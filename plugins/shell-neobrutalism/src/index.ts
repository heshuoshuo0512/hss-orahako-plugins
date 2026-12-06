import {
  definePlugin,
  resolveContributionText,
  validatePluginManifest,
  type AppearanceColorMode,
  type AppearanceSnapshot,
  type ObservableSource,
  type PluginLocale,
  type PluginUIServiceSnapshot,
  type RouteLocation,
  type RouteTargetInput,
  type SlotName,
} from "@orahako/sdk"
import manifestJson from "../manifest.json"
import { neobrutalShellDictionary } from "./dictionary"
import { createBrutalHapticsController } from "./haptics"
import {
  buildMobileTabs,
  buildNavGroups,
  isPagePrimary,
  resolveActivePageForLocation,
  resolveRouteCode,
  type AppNavContribution,
  type ResolvedBrutalChrome,
} from "./nav"
import {
  NeobrutalistShell,
  neobrutalShellChildren,
  type NeobrutalShellInject,
} from "./shell"
import "./slots-declare"
import { inkStore } from "./store"
import { buildNeobrutalistShellCss, type NeobrutalFontUrls } from "./styles"

export {
  buildMobileTabs,
  buildNavGroups,
  buildNeobrutalistShellCss,
  createBrutalHapticsController,
  isPagePrimary,
  NeobrutalistShell,
  neobrutalShellChildren,
  neobrutalShellDictionary,
  resolveActivePageForLocation,
  resolveRouteCode,
}

export const NEOBRUTAL_SHELL_PLUGIN_ID = "hss.shell.neobrutalism"
export const NEOBRUTAL_SHELL_ID = "neobrutalism"

export const manifest = validatePluginManifest(manifestJson)

const FALLBACK_APPEARANCE_SNAPSHOT: AppearanceSnapshot = {
  colorMode: "light",
  resolvedColorMode: "light",
  isDark: false,
}

const STATIC_APPEARANCE_SOURCE: ObservableSource<AppearanceSnapshot> = {
  getSnapshot: () => FALLBACK_APPEARANCE_SNAPSHOT,
  subscribe: () => () => {},
}

export const neobrutalistShellPlugin = definePlugin({
  manifest,
  inject: ["ui", "slots", "router", "navigation", "i18n", "storage", "assets"] as const,
  optionalInject: ["appearance", "haptics", "native", "packageRuntime", "schedule"] as const,
  apply(ctx) {
    const inks = inkStore.create(ctx.storage)
    const hapticsController = createBrutalHapticsController({
      getMode: () => inks.source.getSnapshot().haptics,
      haptics: ctx.haptics,
      native: ctx.native,
    })
    ctx.effect(() => () => {
      hapticsController.dispose()
      inks.dispose()
    })
    const translateLocal = ctx.i18n.translator(neobrutalShellDictionary)
    const fontUrls: NeobrutalFontUrls = {
      archivoUrl: ctx.assets.url("assets/fonts/archivo-latin.woff2"),
      condensedUrl: ctx.assets.url("assets/fonts/barlow-condensed-bold.ttf"),
    }

    // Ensure shared public shell child slots are declared in this plugin scope.
    for (const [name, spec] of Object.entries(neobrutalShellChildren)) {
      const exists = ctx.slots.getSnapshot().declarations.some((decl) => decl.name === name)
      if (!exists) {
        ctx.slots.declare({ name: name as SlotName, kind: spec.kind })
      }
    }

    const resolveStartupPage = (): string =>
      ctx.packageRuntime?.preferenceState?.getSnapshot().startupPage ??
      ctx.packageRuntime?.getStartupPage?.() ??
      ctx.packageRuntime?.defaultLanding?.() ??
      ""

    const groupLabelFor = (group: string): string => {
      switch (group) {
        case "main":
          return translateLocal("shell.groupMain")
        case "academic":
          return translateLocal("shell.groupAcademic")
        case "platform":
          return translateLocal("shell.groupPlatform")
        case "fees":
          return translateLocal("shell.groupFees")
        case "extras":
          return translateLocal("shell.groupExtras")
        case "plugins":
          return translateLocal("shell.groupPlugins")
        case "account":
          return translateLocal("shell.groupAccount")
        default:
          return translateLocal("shell.groupOther")
      }
    }

    const resolveChrome = (
      location: RouteLocation,
      uiSnapshot: PluginUIServiceSnapshot,
      locale: PluginLocale
    ): ResolvedBrutalChrome => {
      const activePage = resolveActivePageForLocation(
        location,
        uiSnapshot.pages,
        ctx.navigation,
        resolveStartupPage()
      )

      const pageTitle = activePage
        ? resolveContributionText({
            dictionary: activePage.dictionary,
            key: activePage.titleKey,
            literal: activePage.title ?? activePage.id,
            locale,
            pluginId: activePage.pluginId,
            i18n: ctx.i18n,
          })
        : translateLocal("shell.brandTitle")

      const showBack = activePage
        ? !activePage.root && !isPagePrimary(activePage, uiSnapshot.navigation)
        : false
      const fullscreen = Boolean(activePage?.fullscreen)
      const hideChrome = fullscreen && activePage?.root === true
      const compactHeader = fullscreen || activePage?.mobileHeader === "compact"
      const routeKey = activePage
        ? `${location.pathname}?${activePage.pluginId}:${activePage.id}`
        : location.href

      const appNav = ctx.navigation.forScope<AppNavContribution>("app")
      const { navGroups, accountItems } = buildNavGroups({
        appNav,
        pages: uiSnapshot.pages,
        activePage,
        locale,
        groupLabel: groupLabelFor,
        i18n: ctx.i18n,
        formatHref: (rawHref) => ctx.router.href(rawHref),
        pushTarget: (pluginId, pageId, params) => {
          ctx.router.push({
            pluginId,
            pageId,
            ...(params !== undefined ? { params } : {}),
          })
        },
      })

      const mobileTabs = buildMobileTabs({
        navigation: ctx.navigation,
        pages: uiSnapshot.pages,
        activePage,
        locationParams: location.params,
        locale,
        i18n: ctx.i18n,
        formatHref: (rawHref) => ctx.router.href(rawHref),
        replaceTarget: (pluginId, pageId, params) => {
          ctx.router.replace({
            pluginId,
            pageId,
            ...(params !== undefined ? { params } : {}),
          })
        },
      })

      const activeTab = mobileTabs.find((tab) => tab.isActive)
      let activeSidebarStamp: string | undefined
      if (!activeTab) {
        for (const group of navGroups) {
          const hit = group.items.find((item) => item.isActive)
          if (hit) {
            activeSidebarStamp = hit.indexCode
            break
          }
        }
        activeSidebarStamp ??= accountItems.find((item) => item.isActive)?.indexCode
      }
      const sectionStamp = activeTab?.indexCode ?? activeSidebarStamp ?? "00"

      return {
        activePage,
        pageTitle,
        routeCode: resolveRouteCode(activePage),
        sectionStamp,
        showBack,
        compactHeader,
        fullscreen,
        hideChrome,
        routeKey,
        navGroups,
        accountItems,
        mobileTabs,
      }
    }

    const resolveBackFallback = (): RouteTargetInput | undefined => {
      const location = ctx.router.current.getSnapshot()
      const snapshot = ctx.ui.getSnapshot()
      const activePage = resolveActivePageForLocation(
        location,
        snapshot.pages,
        ctx.navigation,
        resolveStartupPage()
      )
      if (!activePage || activePage.root || isPagePrimary(activePage, snapshot.navigation)) {
        return undefined
      }
      if (activePage.parent) {
        const siblingParent = snapshot.pages.find(
          (candidate) =>
            candidate.pluginId === activePage.pluginId && candidate.id === activePage.parent
        )
        if (siblingParent) {
          return { pluginId: siblingParent.pluginId, pageId: siblingParent.id }
        }
        const resolvedParent = ctx.navigation.resolve(activePage.parent)
        if (resolvedParent) {
          return { pluginId: resolvedParent.pluginId, pageId: resolvedParent.pageId }
        }
      }
      const primaryTarget = ctx.navigation.primary()
      if (
        primaryTarget &&
        (primaryTarget.pluginId !== activePage.pluginId || primaryTarget.pageId !== activePage.id)
      ) {
        return { pluginId: primaryTarget.pluginId, pageId: primaryTarget.pageId }
      }
      return undefined
    }
    ctx.router.registerBackFallback(resolveBackFallback)

    const setColorMode = (mode: AppearanceColorMode): void => {
      if (ctx.appearance) {
        ctx.appearance.setColorMode(mode)
        return
      }
      if (typeof document !== "undefined") {
        document.documentElement.classList.toggle("dark", mode === "dark")
      }
    }

    ctx.ui.registerShell(
      {
        id: NEOBRUTAL_SHELL_ID,
        name: "新粗野主义界面",
        supportsThemes: false,
        dictionary: neobrutalShellDictionary,
        children: neobrutalShellChildren,
        declareChildren: false,
        inject: (): NeobrutalShellInject => ({
          hooks: {
            location: ctx.router.current,
            ui: ctx.ui.state,
            navRevision: ctx.navigation.state,
            appearance: ctx.appearance?.state ?? STATIC_APPEARANCE_SOURCE,
            shellStyle: inks.source,
            hapticsHardware: hapticsController.hardwareStatus,
            hostHapticsEnabled: hapticsController.hostEnabled,
          },
          selectEdition: inks.actions.selectEdition,
          selectLayout: inks.actions.selectLayout,
          selectVibe: inks.actions.selectVibe,
          selectHaptics: inks.actions.selectHaptics,
          setHostHapticsEnabled: hapticsController.setHostEnabled,
          schedule: ctx.schedule,
          fontUrls,
          resolveChrome,
          setColorMode,
          performHaptic: hapticsController.perform,
          performInnerTap: hapticsController.performInnerTap,
          settingsHref: ctx.router.href({ route: "settings" }),
          navigateToSettings: () => {
            ctx.router.push({ route: "settings" })
          },
          handleBack: () => {
            ctx.router.back()
          },
          registerBackHandler: (onBack, priority) =>
            ctx.router.registerBackGuard(() => {
              onBack()
              return false
            }, priority),
        }),
      },
      NeobrutalistShell
    )
  },
})

export default neobrutalistShellPlugin
