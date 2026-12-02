import { baseCss } from "./base"
import { componentsCss } from "./components"
import { pagesCss } from "./pages"
import { tokensCss } from "./tokens"

export const neobrutalismThemeCss = [tokensCss, baseCss, componentsCss, pagesCss].join("\n")
export const arknightsThemeCss = neobrutalismThemeCss
