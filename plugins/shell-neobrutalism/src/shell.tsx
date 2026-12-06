import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
} from "react"
import type {
  AppearanceColorMode,
  AppearanceSnapshot,
  DerivedComponentProps,
  HapticEffect,
  ObservableSource,
  PluginLocale,
  PluginPageContribution,
  PluginUIServiceSnapshot,
  RouteLocation,
  ScheduleService,
  ShellOwnerProps,
  SlotComponent,
} from "@orahako/sdk"
import {
  BackLayerProvider,
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  HapticsProvider,
  Toaster,
  TooltipProvider,
  type RegisterBackLayer,
} from "@orahako/ui-primitives"
import type { NeobrutalShellDictionary } from "./dictionary"
import type { BrutalHapticsHardwareStatus } from "./haptics"
import {
  BrutalArrowLeft,
  BrutalExit,
  BrutalMoon,
  BrutalRefresh,
  BrutalSettings,
  BrutalSliders,
  BrutalSun,
} from "./icons"
import type { ResolvedBrutalChrome } from "./nav"
import { trackNextCourse } from "./schedule-focus"
import "./slots-declare"
import {
  HAPTIC_MODES,
  INK_EDITIONS,
  LAYOUT_MODES,
  normalizeShellStyleState,
  VIBE_MODES,
  type BrutalHapticMode,
  type BrutalVibeMode,
  type InkEdition,
  type ShellLayoutMode,
  type ShellStyleState,
} from "./store"
import { buildNeobrutalistShellCss, type NeobrutalFontUrls } from "./styles"

export const neobrutalShellChildren = {
  "shell.gate": { kind: "chain" },
  "shell.banner": { kind: "list" },
  "shell.activity": { kind: "list" },
  "shell.header.actions": { kind: "list" },
  "shell.header.below": { kind: "list" },
  "shell.sidebar.footer": { kind: "list" },
  "shell.overlay": { kind: "list" },
} as const

export interface NeobrutalShellInject {
  readonly hooks: {
    readonly location: ObservableSource<RouteLocation>
    readonly ui: ObservableSource<PluginUIServiceSnapshot>
    readonly navRevision: ObservableSource<number>
    readonly appearance: ObservableSource<AppearanceSnapshot>
    readonly shellStyle: ObservableSource<ShellStyleState>
    readonly hapticsHardware: ObservableSource<BrutalHapticsHardwareStatus>
    readonly hostHapticsEnabled: ObservableSource<boolean>
  }
  readonly selectEdition: (edition: InkEdition) => void
  readonly selectLayout: (layout: ShellLayoutMode) => void
  readonly selectVibe: (vibe: BrutalVibeMode) => void
  readonly selectHaptics: (mode: BrutalHapticMode) => void
  readonly setHostHapticsEnabled: (enabled: boolean) => void
  readonly schedule?: ScheduleService | undefined
  readonly fontUrls: NeobrutalFontUrls
  readonly resolveChrome: (
    location: RouteLocation,
    uiSnapshot: PluginUIServiceSnapshot,
    locale: PluginLocale
  ) => ResolvedBrutalChrome
  readonly setColorMode: (mode: AppearanceColorMode) => void
  readonly performHaptic: (effect: HapticEffect) => void
  readonly performInnerTap: () => void
  readonly settingsHref: string
  readonly navigateToSettings: () => void
  readonly handleBack: (activePage: PluginPageContribution | undefined) => void
  readonly registerBackHandler: RegisterBackLayer
}

export type NeobrutalShellProps = DerivedComponentProps<
  ShellOwnerProps,
  NeobrutalShellDictionary,
  typeof neobrutalShellChildren,
  undefined,
  NeobrutalShellInject
>

const SELF_HAPTIC_SELECTOR =
  '[data-slot="switch"], [data-slot="checkbox"], [data-slot="tabs-trigger"], [data-slot="toggle-group-item"], [data-slot="slider"], [data-slot="select-item"], [data-filter-chip]'

const INTERACTIVE_TAP_SELECTOR =
  'button, [role="button"], a[href], summary, [data-schedule-grid] > button, [data-exam-card]'

const HAPTIC_TEST_EFFECTS = [
  { effect: "tap", labelKey: "shell.hapticTestTap" },
  { effect: "segmentTick", labelKey: "shell.hapticTestTick" },
  { effect: "confirm", labelKey: "shell.hapticTestConfirm" },
  { effect: "reject", labelKey: "shell.hapticTestReject" },
] as const

function handleSpaClick(event: MouseEvent<HTMLAnchorElement>, onNavigate: () => void): void {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.altKey ||
    event.ctrlKey ||
    event.shiftKey
  ) {
    return
  }
  event.preventDefault()
  onNavigate()
}

export const NeobrutalistShell: SlotComponent<NeobrutalShellProps> = (props) => {
  const { children, locale, t, selectShell, renderSlot, renderSlotChain } = props
  const location = props.useLocation()
  const uiSnapshot = props.useUi()
  // Subscribe to navigation revisions so dynamic provider/plugin routes re-render immediately.
  const navRevision = props.useNavRevision()
  const appearance = props.useAppearance()
  const styleState = normalizeShellStyleState(props.useShellStyle())
  const { edition: inkEdition, layout: layoutMode, vibe: vibeMode, haptics: hapticMode } = styleState
  const hardwareStatus = props.useHapticsHardware()
  const hostHapticsEnabled = props.useHostHapticsEnabled()

  const [studioOpen, setStudioOpen] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const refreshingRef = useRef(false)
  const refreshTokenRef = useRef(0)
  const performHapticRef = useRef(props.performHaptic)
  const headerRef = useRef<HTMLDivElement>(null)
  const bottomNavRef = useRef<HTMLElement>(null)
  const mainRef = useRef<HTMLElement>(null)

  useEffect(() => {
    performHapticRef.current = props.performHaptic
  }, [props.performHaptic])

  const chrome = useMemo(
    () => props.resolveChrome(location, uiSnapshot, locale),
    // navRevision invalidates cached navigation queries when dynamic routes mount/unmount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [props.resolveChrome, location, uiSnapshot, locale, navRevision]
  )
  const activeEdition = useMemo(
    () => INK_EDITIONS.find((item) => item.id === inkEdition) ?? INK_EDITIONS[0],
    [inkEdition]
  )
  const shellCss = useMemo(() => buildNeobrutalistShellCss(props.fontUrls), [props.fontUrls])
  const isDark = appearance.isDark
  const pagePullRefresh = chrome.activePage?.pullRefresh
  const isRibbonLayout = layoutMode === "ribbon"
  const showBottomDock =
    !chrome.hideChrome && !chrome.fullscreen && !isRibbonLayout && chrome.mobileTabs.length > 0
  const effectiveHapticMode: BrutalHapticMode = hostHapticsEnabled ? hapticMode : "off"

  // Scope all Neo-Brutalist styles to html[data-orahako-shell="neobrutalism"].
  useLayoutEffect(() => {
    if (typeof document === "undefined" || !document.documentElement) return
    const root = document.documentElement
    const previous = root.getAttribute("data-orahako-shell")
    root.setAttribute("data-orahako-shell", "neobrutalism")
    return () => {
      if (previous !== null) {
        root.setAttribute("data-orahako-shell", previous)
      } else {
        root.removeAttribute("data-orahako-shell")
      }
    }
  }, [])

  // Sync palette, spatial layout, and brutalist vibe attributes onto <html>, cleaning up on unmount.
  useLayoutEffect(() => {
    if (typeof document === "undefined" || !document.documentElement) return
    const root = document.documentElement
    root.dataset.nbInk = inkEdition
    root.dataset.nbLayout = layoutMode
    root.dataset.nbVibe = vibeMode
    return () => {
      delete root.dataset.nbInk
      delete root.dataset.nbLayout
      delete root.dataset.nbVibe
    }
  }, [inkEdition, layoutMode, vibeMode])

  const schedulePage = chrome.activePage?.route === "schedule"
  const schedule = props.schedule
  useEffect(() => {
    if (!schedulePage || !schedule || !mainRef.current) return
    return trackNextCourse(mainRef.current, schedule.state)
  }, [schedulePage, schedule, chrome.routeKey])

  // Measure mobile masthead height into --nb-mobile-header-height.
  useLayoutEffect(() => {
    const header = headerRef.current
    if (!header || typeof document === "undefined" || !document.documentElement?.style) return
    const root = document.documentElement
    const syncHeaderHeight = () => {
      const h = header.getBoundingClientRect?.().height ?? 0
      if (h > 0) root.style.setProperty("--nb-mobile-header-height", `${h}px`)
    }
    syncHeaderHeight()
    if (typeof ResizeObserver === "function") {
      const observer = new ResizeObserver(syncHeaderHeight)
      observer.observe(header, { box: "border-box" })
      return () => {
        observer.disconnect()
        root.style.removeProperty("--nb-mobile-header-height")
      }
    }
    return () => {
      root.style.removeProperty("--nb-mobile-header-height")
    }
  }, [
    chrome.hideChrome,
    chrome.compactHeader,
    chrome.routeKey,
    chrome.mobileTabs.length,
    layoutMode,
    vibeMode,
  ])

  // Measure mobile mechanical keycap dock into --mobile-bottom-nav-height (required host contract).
  useLayoutEffect(() => {
    if (typeof document === "undefined" || !document.documentElement?.style) return
    const root = document.documentElement
    if (!showBottomDock) {
      root.style.setProperty(
        "--mobile-bottom-nav-height",
        "var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px))"
      )
      return () => {
        root.style.removeProperty("--mobile-bottom-nav-height")
      }
    }
    const nav = bottomNavRef.current
    if (!nav) return
    const syncDockHeight = () => {
      const rect = nav.getBoundingClientRect?.()
      if (!rect) return
      const clearance =
        typeof window !== "undefined" && window.innerHeight > 0
          ? Math.max(rect.height, Math.round(window.innerHeight - rect.top))
          : rect.height
      if (clearance > 0) root.style.setProperty("--mobile-bottom-nav-height", `${clearance}px`)
    }
    syncDockHeight()
    if (typeof ResizeObserver === "function") {
      const observer = new ResizeObserver(syncDockHeight)
      observer.observe(nav, { box: "border-box" })
      if (typeof window !== "undefined") window.addEventListener("resize", syncDockHeight)
      return () => {
        observer.disconnect()
        if (typeof window !== "undefined") window.removeEventListener("resize", syncDockHeight)
        root.style.removeProperty("--mobile-bottom-nav-height")
      }
    }
    return () => {
      root.style.removeProperty("--mobile-bottom-nav-height")
    }
  }, [showBottomDock, layoutMode, vibeMode, chrome.mobileTabs.length, chrome.fullscreen, chrome.hideChrome])

  useEffect(() => {
    refreshTokenRef.current += 1
    refreshingRef.current = false
    setRefreshing(false)
  }, [chrome.routeKey])

  useEffect(() => {
    return () => {
      refreshTokenRef.current += 1
      refreshingRef.current = false
    }
  }, [])

  // Align with official DefaultShell: subtle physical detent when scrolling hits top or bottom boundary.
  useEffect(() => {
    if (typeof window === "undefined" || typeof window.addEventListener !== "function") return
    const docEl = typeof document !== "undefined" ? document.documentElement : null
    if (!docEl) return

    let lastEdge: "top" | "middle" | "bottom" = "top"
    let lastEdgeHapticAt = 0
    let cachedMaxScroll = docEl.scrollHeight - window.innerHeight
    const refreshMaxScroll = () => {
      cachedMaxScroll = docEl.scrollHeight - window.innerHeight
    }
    const resizeObserver =
      typeof ResizeObserver === "function" ? new ResizeObserver(refreshMaxScroll) : null
    resizeObserver?.observe(docEl)

    const onScroll = () => {
      if (cachedMaxScroll <= 24) {
        lastEdge = "top"
        return
      }
      const y = window.scrollY
      const edge: "top" | "middle" | "bottom" =
        y <= 1 ? "top" : y >= cachedMaxScroll - 1 ? "bottom" : "middle"
      if (edge !== "middle" && lastEdge === "middle") {
        const now = Date.now()
        if (now - lastEdgeHapticAt >= 260) {
          lastEdgeHapticAt = now
          performHapticRef.current("segmentFrequentTick")
        }
      }
      lastEdge = edge
    }

    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", refreshMaxScroll, { passive: true })
    return () => {
      resizeObserver?.disconnect()
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", refreshMaxScroll)
    }
  }, [chrome.routeKey])

  const handlePageRefresh = useCallback(() => {
    if (!pagePullRefresh || refreshingRef.current) return
    props.performHaptic("tap")
    refreshingRef.current = true
    setRefreshing(true)
    const token = ++refreshTokenRef.current
    void (async () => {
      let ok = false
      try {
        await pagePullRefresh.onRefresh()
        ok = true
      } catch {
        // Page owns error reporting.
      } finally {
        if (refreshTokenRef.current === token) {
          refreshingRef.current = false
          setRefreshing(false)
          props.performHaptic(ok ? "confirm" : "reject")
        }
      }
    })()
  }, [pagePullRefresh, props])

  const flipPolarity = useCallback(() => {
    const next: AppearanceColorMode = isDark ? "light" : "dark"
    props.performHaptic(next === "dark" ? "toggleOn" : "toggleOff")
    props.setColorMode(next)
  }, [isDark, props])

  const handleMainClickCapture = useCallback(
    (event: MouseEvent<HTMLElement>) => {
      const target = event.target
      if (!(target instanceof Element)) return
      if (target.closest(SELF_HAPTIC_SELECTOR)) return
      const hit = target.closest(INTERACTIVE_TAP_SELECTOR)
      if (!hit) return
      if (
        hit.matches(':disabled, [data-disabled], [aria-disabled="true"]') ||
        hit.getAttribute("aria-disabled") === "true"
      ) {
        return
      }
      props.performInnerTap()
    },
    [props]
  )

  const handleHeaderActionsClickCapture = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      const target = event.target
      if (!(target instanceof Element)) return
      if (target.closest("button, a[href], [role='button']")) {
        props.performHaptic("tap")
      }
    },
    [props]
  )

  const bannerNode = renderSlot("shell.banner")
  const activityNode = renderSlot("shell.activity")
  const headerActionsNode = renderSlot("shell.header.actions")
  const headerBelowNode = renderSlot("shell.header.below")
  const sidebarFooterNode = renderSlot("shell.sidebar.footer")
  const overlayNode = renderSlot("shell.overlay")

  const desktopNavGroups = useMemo(() => {
    if (chrome.accountItems.length === 0) return chrome.navGroups
    return [
      ...chrome.navGroups,
      {
        group: "account",
        groupCode: `G${String(chrome.navGroups.length + 1).padStart(2, "0")}`,
        label: t("shell.groupAccount"),
        items: chrome.accountItems,
      },
    ]
  }, [chrome.accountItems, chrome.navGroups, t])

  const allRibbonItems = useMemo(
    () => desktopNavGroups.flatMap((group) => group.items),
    [desktopNavGroups]
  )

  const hapticStatusLabel =
    hardwareStatus === "native"
      ? t("shell.hapticStatusNative")
      : hardwareStatus === "web"
        ? t("shell.hapticStatusWeb")
        : hardwareStatus === "no-vibrator"
          ? t("shell.hapticStatusNoVibrator")
          : hardwareStatus === "unsupported"
            ? t("shell.hapticStatusUnsupported")
            : t("shell.hapticStatusChecking")

  const shellBody = (
    <div className="nb-shell-root" data-nb-shell="">
      {!chrome.hideChrome && (
        <aside className="nb-sidebar" data-nb-sidebar="">
          <div className="nb-brand-block">
            <span className="nb-brand-kicker">{t("shell.brandSub")}</span>
            <div className="nb-brand-title">{t("shell.brandTitle")}</div>
          </div>

          <div className="nb-sidebar-scroll">
            {desktopNavGroups.map((group) => (
              <section key={group.group} className="nb-nav-group">
                <div className="nb-nav-group-header">
                  <span className="nb-nav-group-code">{group.groupCode}</span>
                  <span>{group.label}</span>
                </div>
                <div className="nb-nav-list">
                  {group.items.map((item) => {
                    const Icon = item.icon
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        data-active={item.isActive ? "true" : "false"}
                        aria-current={item.isActive ? "page" : undefined}
                        className="nb-nav-item"
                        onClick={(event) => {
                          props.performHaptic(item.isActive ? "tap" : "segmentTick")
                          handleSpaClick(event, item.onNavigate)
                        }}
                      >
                        <span className="nb-nav-item-code">{item.indexCode}</span>
                        <Icon className="size-4 shrink-0" />
                        <span className="min-w-0 flex-1 truncate">{item.title}</span>
                      </a>
                    )
                  })}
                </div>
              </section>
            ))}
          </div>

          <div className="nb-sidebar-footer">
            {sidebarFooterNode}
            <button
              type="button"
              data-nb-sidebar-studio=""
              className="nb-studio-launch-btn"
              onClick={() => {
                setStudioOpen(true)
              }}
            >
              <span className="nb-ink-swatch-bar" aria-hidden="true">
                {activeEdition.colors.slice(0, 4).map((stop, idx) => (
                  <span key={idx} style={{ backgroundColor: stop.bg }} />
                ))}
              </span>
              <span className="min-w-0 flex-1 truncate text-left">{t("shell.matrixTitle")}</span>
              <BrutalSliders className="size-4 shrink-0" />
            </button>
            <div className="nb-sidebar-controls">
              <button
                type="button"
                data-nb-polarity-desktop=""
                className="nb-ctrl-btn"
                onClick={flipPolarity}
                title={t("shell.togglePolarity")}
              >
                {isDark ? <BrutalSun className="size-3.5" /> : <BrutalMoon className="size-3.5" />}
                <span>{isDark ? "LIGHT" : "DARK"}</span>
              </button>
              <a
                href={props.settingsHref}
                className="nb-ctrl-btn"
                onClick={(event) => {
                  props.performHaptic("tap")
                  handleSpaClick(event, props.navigateToSettings)
                }}
                title={t("shell.settings")}
              >
                <BrutalSettings className="size-3.5" />
                <span>SET</span>
              </a>
              <button
                type="button"
                data-nb-restore-shell=""
                className="nb-ctrl-btn"
                onClick={() => {
                  props.performHaptic("confirm")
                  selectShell(undefined)
                }}
                title={t("shell.restoreDefault")}
              >
                <BrutalExit className="size-3.5" />
                <span>DEF</span>
              </button>
            </div>
          </div>
        </aside>
      )}

      <div className="nb-workspace">
        {!chrome.hideChrome && (
          <div ref={headerRef} className="nb-header-host">
            {/* Mobile Two-Deck Street-Poster Masthead */}
            <header
              data-shell-header=""
              data-nb-header=""
              data-nb-compact={chrome.compactHeader ? "true" : "false"}
              className="nb-mobile-header"
            >
              <div className="nb-ticker">
                <div className="nb-ticker-left">
                  <span className="nb-ticker-dot" />
                  <span>
                    {chrome.sectionStamp} // {chrome.routeCode}
                  </span>
                  {activityNode}
                </div>
                <div className="nb-ticker-right">
                  <button
                    type="button"
                    className="nb-ticker-key"
                    data-nb-polarity=""
                    onClick={flipPolarity}
                    aria-label={t("shell.togglePolarity")}
                  >
                    {isDark ? <BrutalSun className="size-3" /> : <BrutalMoon className="size-3" />}
                    <span>{isDark ? "LIGHT" : "DARK"}</span>
                  </button>
                  <button
                    type="button"
                    className="nb-ticker-key"
                    data-nb-matrix-open=""
                    onClick={() => {
                      setStudioOpen(true)
                    }}
                    aria-label={t("shell.openMatrix")}
                  >
                    <BrutalSliders className="size-3" />
                    <span>INDEX</span>
                  </button>
                </div>
              </div>

              <div className="nb-title-deck">
                <div className="nb-title-left">
                  {chrome.showBack ? (
                    <button
                      type="button"
                      data-shell-back=""
                      className="nb-back-key"
                      onClick={() => {
                        props.performHaptic("tap")
                        props.handleBack(chrome.activePage)
                      }}
                      aria-label={t("shell.back")}
                    >
                      <BrutalArrowLeft className="size-5" />
                    </button>
                  ) : (
                    !chrome.compactHeader && (
                      <span className="nb-stamp-box" aria-hidden="true">
                        {chrome.sectionStamp}
                      </span>
                    )
                  )}
                  <h1 className="nb-mobile-title">{chrome.pageTitle}</h1>
                </div>

                <div className="nb-header-actions" onClickCapture={handleHeaderActionsClickCapture}>
                  {headerActionsNode}
                  {pagePullRefresh && pagePullRefresh.gesture === false && (
                    <button
                      type="button"
                      data-shell-refresh=""
                      className="nb-ctrl-btn"
                      disabled={refreshing}
                      onClick={handlePageRefresh}
                      aria-label={t("shell.refresh")}
                    >
                      <BrutalRefresh className={`size-4 ${refreshing ? "animate-spin" : ""}`} />
                    </button>
                  )}
                </div>
              </div>

              {/* Mobile Integrated Top Tab Strip when layout === "ribbon" */}
              {isRibbonLayout && !chrome.fullscreen && chrome.mobileTabs.length > 0 && (
                <nav
                  className="nb-mobile-ribbon"
                  data-nb-mobile-ribbon=""
                  style={{
                    gridTemplateColumns: `repeat(${chrome.mobileTabs.length}, minmax(0, 1fr))`,
                  }}
                  aria-label={t("shell.primaryNav")}
                >
                  {chrome.mobileTabs.map((tab) => {
                    const Icon = tab.icon
                    return (
                      <a
                        key={`${tab.pluginId}:${tab.id}`}
                        href={tab.href}
                        aria-current={tab.isActive ? "page" : undefined}
                        className="nb-mobile-ribbon-tab"
                        onClick={(event) => {
                          props.performHaptic(tab.isActive ? "tap" : "segmentTick")
                          handleSpaClick(event, tab.onNavigate)
                        }}
                      >
                        <span className="nb-ribbon-tab-code">{tab.indexCode}</span>
                        <Icon className="size-3.5 shrink-0" />
                        <span className="truncate">{tab.label}</span>
                      </a>
                    )
                  })}
                </nav>
              )}
            </header>

            {/* Desktop Workspace Masthead */}
            <header className="nb-desktop-header" data-nb-desktop-header="">
              <div className="nb-desktop-title-group">
                {isRibbonLayout && (
                  <span className="nb-ribbon-brand-badge">{t("shell.brandTitle")}</span>
                )}
                {chrome.showBack && (
                  <button
                    type="button"
                    className="nb-back-key"
                    onClick={() => {
                      props.performHaptic("tap")
                      props.handleBack(chrome.activePage)
                    }}
                    aria-label={t("shell.back")}
                  >
                    <BrutalArrowLeft className="size-5" />
                  </button>
                )}
                <h1 className="nb-desktop-title">{chrome.pageTitle}</h1>
                <span className="nb-desktop-route-tag">
                  {chrome.sectionStamp} // {chrome.routeCode}
                </span>
                {activityNode}
              </div>

              <div className="nb-header-actions">
                <div className="contents" onClickCapture={handleHeaderActionsClickCapture}>
                  {headerActionsNode}
                </div>
                {pagePullRefresh && (
                  <button
                    type="button"
                    data-shell-refresh=""
                    className="nb-ctrl-btn"
                    disabled={refreshing}
                    onClick={handlePageRefresh}
                    aria-label={t("shell.refresh")}
                    title={t("shell.refresh")}
                  >
                    <BrutalRefresh className={`size-4 ${refreshing ? "animate-spin" : ""}`} />
                  </button>
                )}
                <button
                  type="button"
                  data-nb-desktop-style=""
                  className="nb-ctrl-btn"
                  onClick={() => {
                    setStudioOpen(true)
                  }}
                  aria-label={t("shell.openMatrix")}
                  title={t("shell.openMatrix")}
                >
                  <BrutalSliders className="size-4" />
                  <span>{t("shell.openStudio")}</span>
                </button>
                <button
                  type="button"
                  data-nb-desktop-polarity=""
                  className="nb-ctrl-btn"
                  onClick={flipPolarity}
                  aria-label={t("shell.togglePolarity")}
                  title={t("shell.togglePolarity")}
                >
                  {isDark ? <BrutalSun className="size-4" /> : <BrutalMoon className="size-4" />}
                  <span>{isDark ? "LIGHT" : "DARK"}</span>
                </button>
              </div>
            </header>

            {/* Desktop Full-Width Horizontal Module Strip when layout === "ribbon" */}
            {isRibbonLayout && (
              <nav
                className="nb-desktop-ribbon"
                data-nb-desktop-ribbon=""
                aria-label={t("shell.primaryNav")}
              >
                {allRibbonItems.map((item) => {
                  const Icon = item.icon
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      data-active={item.isActive ? "true" : "false"}
                      aria-current={item.isActive ? "page" : undefined}
                      className="nb-desktop-ribbon-item"
                      onClick={(event) => {
                        props.performHaptic(item.isActive ? "tap" : "segmentTick")
                        handleSpaClick(event, item.onNavigate)
                      }}
                    >
                      <span className="nb-ribbon-item-code">{item.indexCode}</span>
                      <Icon className="size-3.5 shrink-0" />
                      <span>{item.title}</span>
                    </a>
                  )
                })}
              </nav>
            )}

            {headerBelowNode}
          </div>
        )}

        <main
          ref={mainRef}
          data-shell-main=""
          data-nb-hide-chrome={chrome.hideChrome ? "true" : "false"}
          data-nb-fullscreen={chrome.fullscreen ? "true" : "false"}
          data-nb-dock-hidden={showBottomDock ? "false" : "true"}
          className="nb-main"
          onClickCapture={handleMainClickCapture}
        >
          <div className="nb-banners" data-shell-banners="">
            {bannerNode}
          </div>

          <div
            key={chrome.routeKey}
            data-shell-page-outlet=""
            data-nb-fullscreen={chrome.fullscreen ? "true" : "false"}
            className="nb-outlet"
          >
            {children ?? <p>{t("shell.empty")}</p>}
          </div>
        </main>

        {/* Mobile Mechanical Keycap Bottom Dock */}
        {showBottomDock && (
          <nav
            ref={bottomNavRef}
            data-shell-bottom-nav=""
            data-nb-dock=""
            className="nb-dock"
            style={{
              gridTemplateColumns: `repeat(${chrome.mobileTabs.length}, minmax(0, 1fr))`,
            }}
            aria-label={t("shell.primaryNav")}
          >
            {chrome.mobileTabs.map((tab) => {
              const Icon = tab.icon
              const BadgeComp = tab.badge
              return (
                <a
                  key={`${tab.pluginId}:${tab.id}`}
                  href={tab.href}
                  aria-current={tab.isActive ? "page" : undefined}
                  className="nb-dock-key"
                  onClick={(event) => {
                    props.performHaptic(tab.isActive ? "tap" : "segmentTick")
                    handleSpaClick(event, tab.onNavigate)
                  }}
                >
                  <span className="nb-dock-key-index">{tab.indexCode}</span>
                  <span className="relative inline-flex items-center justify-center">
                    <Icon className="size-5" />
                    {BadgeComp ? <BadgeComp /> : null}
                  </span>
                  <span className="nb-dock-key-label">{tab.label}</span>
                </a>
              )
            })}
          </nav>
        )}
      </div>

      {/* Pure Neo-Brutalist Style & Haptics Studio Drawer (zero G01+ module duplication) */}
      <Drawer open={studioOpen} onOpenChange={setStudioOpen}>
        <DrawerContent data-nb-matrix="" className="nb-matrix-drawer">
          <DrawerHeader className="pb-1">
            <DrawerTitle>{t("shell.matrixTitle")}</DrawerTitle>
            <DrawerDescription>{t("shell.matrixDesc")}</DrawerDescription>
          </DrawerHeader>
          <div className="nb-matrix-body" data-vaul-no-drag="">
            <div className="nb-studio-stack">
              <fieldset className="nb-ink-picker">
                <legend>{t("shell.layoutSection")}</legend>
                <div className="nb-layout-options">
                  {LAYOUT_MODES.map(({ id, code, labelKey }) => (
                    <button
                      key={id}
                      type="button"
                      className="nb-style-chip"
                      data-nb-layout-select={id}
                      aria-pressed={layoutMode === id}
                      onClick={() => {
                        props.performHaptic("segmentTick")
                        props.selectLayout(id)
                      }}
                    >
                      <span className="nb-chip-code">{code}</span>
                      <span>{t(labelKey)}</span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="nb-ink-picker">
                <legend>{t("shell.vibeSection")}</legend>
                <div className="nb-ink-options">
                  {VIBE_MODES.map(({ id, code, labelKey }) => (
                    <button
                      key={id}
                      type="button"
                      className="nb-style-chip"
                      data-nb-vibe-select={id}
                      aria-pressed={vibeMode === id}
                      onClick={() => {
                        props.performHaptic("segmentTick")
                        props.selectVibe(id)
                      }}
                    >
                      <span className="nb-chip-code">{code}</span>
                      <span>{t(labelKey)}</span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="nb-ink-picker">
                <legend>{t("shell.editionSection")}</legend>
                <div className="nb-ink-options">
                  {INK_EDITIONS.map(({ id, labelKey, colors }) => (
                    <button
                      key={id}
                      type="button"
                      className="nb-ink-key"
                      data-nb-ink-select={id}
                      aria-pressed={inkEdition === id}
                      onClick={() => {
                        props.performHaptic("segmentTick")
                        props.selectEdition(id)
                      }}
                    >
                      <span className="nb-ink-swatch-bar" aria-hidden="true">
                        {colors.slice(0, 4).map((stop, idx) => (
                          <span key={idx} style={{ backgroundColor: stop.bg }} />
                        ))}
                      </span>
                      <span>{t(labelKey)}</span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="nb-ink-picker">
                <legend className="nb-haptic-legend">
                  <span>{t("shell.hapticSection")}</span>
                  <span className="nb-haptic-status" data-status={hardwareStatus}>
                    {hapticStatusLabel}
                  </span>
                </legend>
                <div className="nb-layout-options">
                  {HAPTIC_MODES.map(({ id, code, labelKey }) => (
                    <button
                      key={id}
                      type="button"
                      className="nb-style-chip"
                      data-nb-haptic-select={id}
                      aria-pressed={effectiveHapticMode === id}
                      onClick={() => {
                        if (id === "off") {
                          props.performHaptic("toggleOff")
                          props.selectHaptics("off")
                          props.setHostHapticsEnabled(false)
                        } else {
                          props.setHostHapticsEnabled(true)
                          props.selectHaptics(id)
                          props.performHaptic(id === "all" ? "toggleOn" : "segmentTick")
                        }
                      }}
                    >
                      <span className="nb-chip-code">{code}</span>
                      <span>{t(labelKey)}</span>
                    </button>
                  ))}
                </div>
                <div className="nb-haptic-test-row">
                  <span className="nb-haptic-test-label">{t("shell.hapticTestLabel")}</span>
                  <div className="nb-haptic-test-btns">
                    {HAPTIC_TEST_EFFECTS.map(({ effect, labelKey }) => (
                      <button
                        key={effect}
                        type="button"
                        className="nb-haptic-test-key"
                        data-nb-haptic-test={effect}
                        disabled={effectiveHapticMode === "off"}
                        onClick={() => props.performHaptic(effect)}
                      >
                        {t(labelKey)}
                      </button>
                    ))}
                  </div>
                </div>
              </fieldset>

              <fieldset className="nb-ink-picker">
                <legend>{t("shell.polaritySection")}</legend>
                <div className="nb-polarity-bar">
                  {(
                    [
                      ["light", t("shell.modeLight")],
                      ["dark", t("shell.modeDark")],
                      ["system", t("shell.modeSystem")],
                    ] as const
                  ).map(([mode, label]) => (
                    <button
                      key={mode}
                      type="button"
                      className="nb-polarity-opt"
                      data-active={appearance.colorMode === mode ? "true" : "false"}
                      onClick={() => {
                        props.performHaptic(
                          mode === "dark"
                            ? "toggleOn"
                            : mode === "light"
                              ? "toggleOff"
                              : "segmentTick"
                        )
                        props.setColorMode(mode)
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>

            <button
              type="button"
              className="nb-ctrl-btn w-full"
              data-nb-drawer-restore=""
              onClick={() => {
                props.performHaptic("confirm")
                setStudioOpen(false)
                selectShell(undefined)
              }}
            >
              <BrutalExit className="size-4" />
              <span>{t("shell.restoreDefault")}</span>
            </button>
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  )

  return (
    <BackLayerProvider registerBackHandler={props.registerBackHandler}>
      <HapticsProvider perform={props.performHaptic}>
        <TooltipProvider>
          <style data-neobrutalism-shell="">{shellCss}</style>
          {renderSlotChain("shell.gate", shellBody)}
          {overlayNode}
          <Toaster
            theme={isDark ? "dark" : "light"}
            mobileOffset={{
              top: "calc(var(--nb-mobile-header-height, 5.25rem) + 0.5rem)",
              bottom: "0.5rem",
              left: "0.75rem",
              right: "0.75rem",
            }}
          />
        </TooltipProvider>
      </HapticsProvider>
    </BackLayerProvider>
  )
}
