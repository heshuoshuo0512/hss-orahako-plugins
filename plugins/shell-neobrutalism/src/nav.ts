import {
  isAppNavigation,
  pluginPageHref,
  resolveContributionText,
  type PluginAppNavigationDefinition,
  type PluginI18nService,
  type PluginIcon,
  type PluginLocale,
  type PluginNavigationContribution,
  type PluginNavigationService,
  type PluginPageContribution,
  type RouteLocation,
  type RouteParams,
} from "@orahako/sdk"
import type { ComponentType } from "react"

export type AppNavContribution = PluginNavigationContribution & PluginAppNavigationDefinition

export interface BrutalNavItem {
  readonly id: string
  readonly indexCode: string
  readonly pluginId: string
  readonly pageId: string
  readonly title: string
  readonly href: string
  readonly icon: PluginIcon
  readonly isActive: boolean
  readonly onNavigate: () => void
}

export interface BrutalNavGroup {
  readonly group: string
  readonly groupCode: string
  readonly label: string
  readonly items: readonly BrutalNavItem[]
}

export interface BrutalMobileTab {
  readonly id: string
  readonly indexCode: string
  readonly pluginId: string
  readonly href: string
  readonly label: string
  readonly icon: PluginIcon
  readonly badge?: ComponentType
  readonly isActive: boolean
  readonly onNavigate: () => void
}

export interface ResolvedBrutalChrome {
  readonly activePage: PluginPageContribution | undefined
  readonly pageTitle: string
  readonly routeCode: string
  readonly sectionStamp: string
  readonly showBack: boolean
  readonly compactHeader: boolean
  readonly fullscreen: boolean
  readonly hideChrome: boolean
  readonly routeKey: string
  readonly navGroups: readonly BrutalNavGroup[]
  readonly accountItems: readonly BrutalNavItem[]
  readonly mobileTabs: readonly BrutalMobileTab[]
}

const KNOWN_GROUP_ORDER = ["main", "academic", "platform", "fees", "extras", "plugins", "account"]

function padIndex(n: number): string {
  return String(n).padStart(2, "0")
}

function navParamsMatch(
  paramsSpec: Readonly<Record<string, string | number>> | undefined,
  locationParams: RouteParams
): boolean {
  if (!paramsSpec) return true
  return Object.entries(paramsSpec).every(
    ([key, expected]) => locationParams[key] === String(expected)
  )
}

export function resolveActivePageForLocation(
  location: RouteLocation,
  pages: readonly PluginPageContribution[],
  navigation: Pick<PluginNavigationService, "resolve" | "primary">,
  defaultLanding: string
): PluginPageContribution | undefined {
  const findPage = (pluginId: string, pageId: string): PluginPageContribution | undefined =>
    pages.find((page) => page.pluginId === pluginId && page.id === pageId)

  if (location.route) {
    const target = navigation.resolve(location.route)
    return target ? findPage(target.pluginId, target.pageId) : undefined
  }
  if (location.pluginId) {
    return findPage(location.pluginId, location.pageId ?? "index")
  }
  const fallback =
    (defaultLanding ? navigation.resolve(defaultLanding) : undefined) ?? navigation.primary()
  return fallback ? findPage(fallback.pluginId, fallback.pageId) : undefined
}

export function isPagePrimary(
  page: PluginPageContribution,
  navigation: readonly PluginNavigationContribution[]
): boolean {
  if (page.primary) return true
  return navigation.some(
    (item) =>
      isAppNavigation(item) &&
      item.pluginId === page.pluginId &&
      item.page === page.id &&
      item.primary === true
  )
}

export function resolveRouteCode(activePage: PluginPageContribution | undefined): string {
  if (!activePage) return "ROOT"
  if (activePage.route) return activePage.route.replace(/[^a-zA-Z0-9-]/g, "").toUpperCase()
  const tail = activePage.pluginId.split(".").pop() ?? activePage.id
  return tail.replace(/[^a-zA-Z0-9-]/g, "").toUpperCase()
}

function resolveActiveScopedNavId(
  scopedItems: readonly PluginNavigationContribution[],
  pages: readonly PluginPageContribution[],
  activePluginId: string,
  activePageId: string,
  params: RouteParams
): string | undefined {
  const selectForPage = (pageId: string): string | undefined => {
    const candidates = scopedItems.filter((item) => item.page === pageId)
    return (candidates.find((item) => navParamsMatch(item.params, params)) ?? candidates[0])?.id
  }

  const direct = selectForPage(activePageId)
  if (direct) return direct

  const visited = new Set<string>([activePageId])
  let cursor = pages.find((page) => page.pluginId === activePluginId && page.id === activePageId)
  while (cursor?.parent && !visited.has(cursor.parent)) {
    const parentId = cursor.parent
    const matched = selectForPage(parentId)
    if (matched) return matched
    visited.add(parentId)
    cursor = pages.find((page) => page.pluginId === activePluginId && page.id === parentId)
  }
  return undefined
}

export function buildNavGroups(options: {
  readonly appNav: readonly AppNavContribution[]
  readonly pages: readonly PluginPageContribution[]
  readonly activePage: PluginPageContribution | undefined
  readonly locale: PluginLocale
  readonly groupLabel: (group: string) => string
  readonly i18n: Pick<PluginI18nService, "translate">
  readonly formatHref: (rawHref: string) => string
  readonly pushTarget: (
    pluginId: string,
    pageId: string,
    params?: Readonly<Record<string, string | number>>
  ) => void
}): {
  readonly navGroups: readonly BrutalNavGroup[]
  readonly accountItems: readonly BrutalNavItem[]
} {
  const sidebarAppNav = options.appNav.filter((item) => item.sidebar !== false)
  const pageMap = new Map<string, PluginPageContribution>()
  for (const page of options.pages) {
    pageMap.set(`${page.pluginId}:${page.id}`, page)
  }
  const pluginNavCounts = new Map<string, number>()
  for (const item of options.appNav) {
    pluginNavCounts.set(item.pluginId, (pluginNavCounts.get(item.pluginId) ?? 0) + 1)
  }

  const grouped = new Map<string, AppNavContribution[]>()
  for (const item of sidebarAppNav) {
    const list = grouped.get(item.group)
    if (list) list.push(item)
    else grouped.set(item.group, [item])
  }

  const sortedKeys = Array.from(grouped.keys()).sort((a, b) => {
    const aIdx = KNOWN_GROUP_ORDER.indexOf(a)
    const bIdx = KNOWN_GROUP_ORDER.indexOf(b)
    const aRank = aIdx >= 0 ? aIdx : 100
    const bRank = bIdx >= 0 ? bIdx : 100
    return aRank - bRank || a.localeCompare(b)
  })

  let globalCounter = 1
  const toItem = (item: AppNavContribution): BrutalNavItem => {
    const targetPage = pageMap.get(`${item.pluginId}:${item.page}`)
    const rawHref = pluginPageHref(item.pluginId, item.page, item.params)
    const active = options.activePage
      ? options.activePage.pluginId === item.pluginId &&
        (options.activePage.id === item.page || pluginNavCounts.get(item.pluginId) === 1)
      : false
    const indexCode = padIndex(globalCounter++)

    return {
      id: `${item.pluginId}:${item.id}`,
      indexCode,
      pluginId: item.pluginId,
      pageId: item.page,
      title: resolveContributionText({
        dictionary: targetPage?.dictionary,
        key: item.titleKey,
        literal: item.title ?? targetPage?.title ?? item.id,
        locale: options.locale,
        pluginId: item.pluginId,
        i18n: options.i18n,
      }),
      href: options.formatHref(rawHref),
      icon: item.icon,
      isActive: active,
      onNavigate: () => options.pushTarget(item.pluginId, item.page, item.params),
    }
  }

  const navGroups: BrutalNavGroup[] = []
  let accountItems: BrutalNavItem[] = []
  let groupCounter = 1

  for (const groupKey of sortedKeys) {
    const rawItems = grouped.get(groupKey) ?? []
    const mapped = rawItems.map(toItem)
    if (groupKey === "account") {
      accountItems = mapped
    } else if (mapped.length > 0) {
      navGroups.push({
        group: groupKey,
        groupCode: `G${padIndex(groupCounter++)}`,
        label: options.groupLabel(groupKey),
        items: mapped,
      })
    }
  }

  return { navGroups, accountItems }
}

export function buildMobileTabs(options: {
  readonly navigation: Pick<PluginNavigationService, "forScope">
  readonly pages: readonly PluginPageContribution[]
  readonly activePage: PluginPageContribution | undefined
  readonly locationParams: RouteParams
  readonly locale: PluginLocale
  readonly i18n: Pick<PluginI18nService, "translate">
  readonly formatHref: (rawHref: string) => string
  readonly replaceTarget: (
    pluginId: string,
    pageId: string,
    params?: Readonly<Record<string, string | number>>
  ) => void
}): readonly BrutalMobileTab[] {
  const pageMap = new Map<string, PluginPageContribution>()
  for (const page of options.pages) {
    pageMap.set(`${page.pluginId}:${page.id}`, page)
  }

  const activePluginId = options.activePage?.pluginId
  const activePageId = options.activePage?.id
  const scopedItems = activePluginId ? options.navigation.forScope("plugin", activePluginId) : []

  if (scopedItems.length > 0 && activePluginId && activePageId) {
    const activeNavId = resolveActiveScopedNavId(
      scopedItems,
      options.pages,
      activePluginId,
      activePageId,
      options.locationParams
    )
    return scopedItems.map((item, idx) => {
      const targetPage = pageMap.get(`${item.pluginId}:${item.page}`)
      const rawHref = pluginPageHref(item.pluginId, item.page, item.params)
      return {
        id: item.id,
        indexCode: padIndex(idx + 1),
        pluginId: item.pluginId,
        href: options.formatHref(rawHref),
        label: resolveContributionText({
          dictionary: targetPage?.dictionary,
          key: item.titleKey,
          literal: item.title ?? targetPage?.title ?? item.id,
          locale: options.locale,
          pluginId: item.pluginId,
          i18n: options.i18n,
        }),
        icon: item.icon,
        ...(item.badge !== undefined ? { badge: item.badge } : {}),
        isActive: item.id === activeNavId,
        onNavigate: () => options.replaceTarget(item.pluginId, item.page, item.params),
      }
    })
  }

  const appPrimary = options.navigation
    .forScope<AppNavContribution>("app")
    .filter((item) => item.primary === true)

  return appPrimary.map((item, idx) => {
    const targetPage = pageMap.get(`${item.pluginId}:${item.page}`)
    const rawHref = pluginPageHref(item.pluginId, item.page, item.params)
    const isActive = options.activePage ? options.activePage.pluginId === item.pluginId : false
    return {
      id: item.id,
      indexCode: padIndex(idx + 1),
      pluginId: item.pluginId,
      href: options.formatHref(rawHref),
      label: resolveContributionText({
        dictionary: targetPage?.dictionary,
        key: item.titleKey,
        literal: item.title ?? targetPage?.title ?? item.id,
        locale: options.locale,
        pluginId: item.pluginId,
        i18n: options.i18n,
      }),
      icon: item.icon,
      ...(item.badge !== undefined ? { badge: item.badge } : {}),
      isActive,
      onNavigate: () => options.replaceTarget(item.pluginId, item.page, item.params),
    }
  })
}
