import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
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
  handleSpaClick,
  Toaster,
  TooltipProvider,
  type RegisterBackLayer,
} from "@orahako/ui-primitives"
import type { NeobrutalShellDictionary } from "./dictionary"
import {
  BrutalArrowLeft,
  BrutalExit,
  BrutalGrid,
  BrutalMoon,
  BrutalRefresh,
  BrutalSettings,
  BrutalSun,
} from "./icons"
import type { ResolvedBrutalChrome } from "./nav"
import { trackNextCourse } from "./schedule-focus"
import "./slots-declare"
import { INK_EDITIONS, type InkEdition } from "./store"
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
    readonly inkEdition: ObservableSource<InkEdition>
  }
  readonly selectEdition: (edition: InkEdition) => void
  readonly schedule?: ScheduleService | undefined
  readonly fontUrls: NeobrutalFontUrls
  readonly resolveChrome: (
    location: RouteLocation,
    uiSnapshot: PluginUIServiceSnapshot,
    locale: PluginLocale
  ) => ResolvedBrutalChrome
  readonly setColorMode: (mode: AppearanceColorMode) => void
  readonly performHaptic: (effect: HapticEffect) => void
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

export const NeobrutalistShell: SlotComponent<NeobrutalShellProps> = (props) => {
  const { children, locale, t, selectShell, renderSlot, renderSlotChain } = props
  const location = props.useLocation()
  const uiSnapshot = props.useUi()
  // Subscribe to navigation revisions so dynamic provider/plugin routes re-render immediately.
  props.useNavRevision()
  const appearance = props.useAppearance()
  const savedEdition = props.useInkEdition()
  const inkEdition = INK_EDITIONS.find(({ id }) => id === savedEdition)?.id ?? INK_EDITIONS[0].id

  const [matrixOpen, setMatrixOpen] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const refreshingRef = useRef(false)
  const refreshTokenRef = useRef(0)
  const headerRef = useRef<HTMLDivElement>(null)
  const bottomNavRef = useRef<HTMLElement>(null)
  const mainRef = useRef<HTMLElement>(null)

  const chrome = props.resolveChrome(location, uiSnapshot, locale)
  const shellCss = useMemo(() => buildNeobrutalistShellCss(props.fontUrls), [props.fontUrls])
  const isDark = appearance.isDark
  const pagePullRefresh = chrome.activePage?.pullRefresh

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

  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.nbInk = inkEdition
    return () => {
      delete root.dataset.nbInk
    }
  }, [inkEdition])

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
  }, [chrome.hideChrome, chrome.compactHeader, chrome.routeKey])

  // Measure mobile mechanical keycap dock into --mobile-bottom-nav-height (required host contract).
  useLayoutEffect(() => {
    const nav = bottomNavRef.current
    if (!nav || typeof document === "undefined" || !document.documentElement?.style) return
    const root = document.documentElement
    const syncDockHeight = () => {
      const h = nav.getBoundingClientRect?.().height ?? 0
      if (h > 0) root.style.setProperty("--mobile-bottom-nav-height", `${h}px`)
    }
    syncDockHeight()
    if (typeof ResizeObserver === "function") {
      const observer = new ResizeObserver(syncDockHeight)
      observer.observe(nav, { box: "border-box" })
      return () => {
        observer.disconnect()
        root.style.removeProperty("--mobile-bottom-nav-height")
      }
    }
    return () => {
      root.style.removeProperty("--mobile-bottom-nav-height")
    }
  }, [chrome.mobileTabs.length, chrome.fullscreen, chrome.hideChrome])

  // Reset scroll & refresh state on route transition.
  useEffect(() => {
    if (typeof window !== "undefined") window.scrollTo?.(0, 0)
    if (mainRef.current) mainRef.current.scrollTop = 0
    refreshTokenRef.current += 1
    refreshingRef.current = false
    setRefreshing(false)
    setMatrixOpen(false)
  }, [chrome.routeKey])

  useEffect(() => {
    return () => {
      refreshTokenRef.current += 1
      refreshingRef.current = false
    }
  }, [])

  const handlePageRefresh = useCallback(() => {
    if (!pagePullRefresh || refreshingRef.current) return
    refreshingRef.current = true
    setRefreshing(true)
    const token = ++refreshTokenRef.current
    void (async () => {
      try {
        await pagePullRefresh.onRefresh()
      } catch {
        // Page owns error reporting.
      } finally {
        if (refreshTokenRef.current === token) {
          refreshingRef.current = false
          setRefreshing(false)
        }
      }
    })()
  }, [pagePullRefresh])

  const flipPolarity = useCallback(() => {
    const next: AppearanceColorMode = isDark ? "light" : "dark"
    props.performHaptic(next === "dark" ? "toggleOn" : "toggleOff")
    props.setColorMode(next)
  }, [isDark, props])

  const bannerNode = renderSlot("shell.banner")
  const activityNode = renderSlot("shell.activity")
  const headerActionsNode = renderSlot("shell.header.actions")
  const headerBelowNode = renderSlot("shell.header.below")
  const sidebarFooterNode = renderSlot("shell.sidebar.footer")
  const overlayNode = renderSlot("shell.overlay")

  const allMatrixGroups = useMemo(() => {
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

  const inkPicker = (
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
            onClick={() => props.selectEdition(id)}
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
  )

  const shellBody = (
    <div className="nb-shell-root" data-nb-shell="">
      {!chrome.hideChrome && (
        <aside className="nb-sidebar" data-nb-sidebar="">
          <div className="nb-brand-block">
            <span className="nb-brand-kicker">{t("shell.brandSub")}</span>
            <div className="nb-brand-title">{t("shell.brandTitle")}</div>
          </div>

          <div className="nb-sidebar-scroll">
            {allMatrixGroups.map((group) => (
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
                        onClick={(event) => handleSpaClick(event, item.onNavigate)}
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
            {inkPicker}
            <div className="nb-sidebar-controls">
              <button
                type="button"
                className="nb-ctrl-btn"
                data-nb-polarity-desktop=""
                onClick={flipPolarity}
                title={t("shell.togglePolarity")}
                aria-label={t("shell.togglePolarity")}
              >
                {isDark ? <BrutalSun className="size-3.5" /> : <BrutalMoon className="size-3.5" />}
                <span>{isDark ? "LIGHT" : "DARK"}</span>
              </button>
              <a
                href={props.settingsHref}
                className="nb-ctrl-btn"
                onClick={(event) => handleSpaClick(event, props.navigateToSettings)}
                title={t("shell.settings")}
                aria-label={t("shell.settings")}
              >
                <BrutalSettings className="size-3.5" />
                <span>SET</span>
              </a>
              <button
                type="button"
                className="nb-ctrl-btn"
                data-nb-restore-shell=""
                onClick={() => selectShell(undefined)}
                title={t("shell.restoreDefault")}
                aria-label={t("shell.restoreDefault")}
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
                      props.performHaptic("segmentTick")
                      setMatrixOpen(true)
                    }}
                    aria-label={t("shell.openMatrix")}
                  >
                    <BrutalGrid className="size-3" />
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
                      onClick={() => props.handleBack(chrome.activePage)}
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

                <div className="nb-header-actions">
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
            </header>

            {/* Desktop Workspace Masthead */}
            <header className="nb-desktop-header" data-nb-desktop-header="">
              <div className="nb-desktop-title-group">
                {chrome.showBack && (
                  <button
                    type="button"
                    className="nb-back-key"
                    onClick={() => props.handleBack(chrome.activePage)}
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
                {headerActionsNode}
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
            {headerBelowNode}
          </div>
        )}

        <main
          ref={mainRef}
          data-shell-main=""
          data-nb-hide-chrome={chrome.hideChrome ? "true" : "false"}
          data-nb-fullscreen={chrome.fullscreen ? "true" : "false"}
          className="nb-main"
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
        {!chrome.hideChrome && !chrome.fullscreen && chrome.mobileTabs.length > 0 && (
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
                  onClick={(event) => handleSpaClick(event, tab.onNavigate)}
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

      {/* All-Modules Brutalist Command Matrix Drawer */}
      <Drawer open={matrixOpen} onOpenChange={setMatrixOpen}>
        <DrawerContent data-nb-matrix="">
          <DrawerHeader>
            <DrawerTitle>{t("shell.matrixTitle")}</DrawerTitle>
            <DrawerDescription>{t("shell.matrixDesc")}</DrawerDescription>
          </DrawerHeader>
          <div className="nb-matrix-body">
            {inkPicker}
            <section className="nb-nav-group">
              <div className="nb-nav-group-header">
                <span className="nb-nav-group-code">SYS</span>
                <span>{t("shell.polaritySection")}</span>
              </div>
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
                    onClick={() => props.setColorMode(mode)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </section>

            {allMatrixGroups.map((group) => (
              <section key={group.group} className="nb-nav-group">
                <div className="nb-nav-group-header">
                  <span className="nb-nav-group-code">{group.groupCode}</span>
                  <span>{group.label}</span>
                </div>
                <div className="nb-matrix-grid">
                  {group.items.map((item) => {
                    const Icon = item.icon
                    return (
                      <button
                        key={item.id}
                        type="button"
                        data-active={item.isActive ? "true" : "false"}
                        className="nb-matrix-card"
                        onClick={() => {
                          setMatrixOpen(false)
                          item.onNavigate()
                        }}
                      >
                        <span className="nb-matrix-badge">{item.indexCode}</span>
                        <Icon className="size-4 shrink-0" />
                        <span className="min-w-0 flex-1 truncate">{item.title}</span>
                      </button>
                    )
                  })}
                </div>
              </section>
            ))}

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                className="nb-ctrl-btn"
                onClick={() => {
                  setMatrixOpen(false)
                  props.navigateToSettings()
                }}
              >
                <BrutalSettings className="size-4" />
                <span>{t("shell.settings")}</span>
              </button>
              <button
                type="button"
                className="nb-ctrl-btn"
                onClick={() => {
                  setMatrixOpen(false)
                  selectShell(undefined)
                }}
              >
                <BrutalExit className="size-4" />
                <span>{t("shell.restoreDefault")}</span>
              </button>
            </div>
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
