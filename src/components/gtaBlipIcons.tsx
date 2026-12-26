/**
 * [INPUT]: 依赖 ../types/map 的 BlipIconType 与 ../utils/coords 的 escapeHtml
 * [OUTPUT]: 导出 28 种 GTA VI 实机雷达剪影 SVG 字典、BlipSvgIcon 组件、getBlipSvgMarkup、getBlipSvgInner、getBlipColor 与 CUSTOM_PIN_COLORS
 * [POS]: 全站雷达图标视觉源，统一供给 Sidebar 暂停菜单图例、PoiDetailDrawer 地点情报卡与 MapCanvas Leaflet DivIcon
 * [PROTOCOL]: 变更时更新此头部，然后检查 GEMINI.md
 */

import type { BlipIconType } from '../types/map';
import { escapeHtml } from '../utils/coords';

/** 全部 28 种 GTA VI 实机雷达剪影路径（统一 24x24 viewBox，实心几何剪影 + 负空间镂空） */
const BLIP_SVG_INNER: Record<BlipIconType, string> = {
  hidden_money:
    '<path d="M10.6 1.8h2.8v2.3c2.6.4 4.4 1.8 4.9 4.1h-3.2c-.4-1-1.4-1.6-3-1.6-1.8 0-2.8.7-2.8 1.8 0 1.2 1 1.6 3.4 2.1 3.6.8 5.9 1.9 5.9 5 0 2.6-2 4.3-5.2 4.7v2.2h-2.8v-2.2c-3.1-.4-5-2.1-5.3-4.7h3.2c.3 1.4 1.5 2.2 3.5 2.2 2 0 3.2-.7 3.2-2 0-1.3-1.1-1.7-3.7-2.3C8 12.7 6 11.5 6 8.7c0-2.5 1.8-4.2 4.6-4.6V1.8Z"/>',
  hidden_drugs:
    '<path d="M4.6 4.6a5.2 5.2 0 0 1 7.4 0l7.4 7.4a5.23 5.23 0 0 1-7.4 7.4L4.6 12a5.2 5.2 0 0 1 0-7.4Z"/><path d="M15.7 8.3 8.3 15.7" stroke="__TILE__" stroke-width="1.8" fill="none"/>',
  hidden_cars:
    '<path fill-rule="evenodd" d="M5 11 6.7 6.4A2.2 2.2 0 0 1 8.8 5h6.4a2.2 2.2 0 0 1 2.1 1.4L19 11h.8A1.2 1.2 0 0 1 21 12.2V19h-3v-1.8H6V19H3v-6.8A1.2 1.2 0 0 1 4.2 11H5Zm2.7 0h8.6l-1.2-3.3H8.9L7.7 11ZM7 15.4a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6Zm10 0a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6Z"/>',
  hidden_guns:
    '<path fill-rule="evenodd" d="M3 6.5h17.5a1 1 0 0 1 1 1v3.2a1 1 0 0 1-1 1H14l-.9 2.3H9.5L7.8 20H4.2l1.9-7.5H3a1 1 0 0 1-1-1V7.5a1 1 0 0 1 1-1Zm6.6 5.2-.5 1.3h2.6l.5-1.3H9.6Z"/>',
  hidden_clue:
    '<path d="M2.5 5h19v14h-19z"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5" stroke="__TILE__" stroke-width="1.9" fill="none"/>',
  safehouse:
    '<path fill-rule="evenodd" d="M12 2.5 2 11h3v10h14V11h3L12 2.5Zm-2 16.5v-5h4v5h-4Z"/>',
  hotel:
    '<path d="M2 6h2v6h16a2 2 0 0 1 2 2v5h-2v-3H4v3H2V6Z"/><circle cx="7.5" cy="9.2" r="2"/><path d="M10.5 7.5H18a3 3 0 0 1 3 3V11H10.5V7.5Z"/>',
  gun:
    '<path fill-rule="evenodd" d="M3 6.5h17.5a1 1 0 0 1 1 1v3.2a1 1 0 0 1-1 1H14l-.9 2.3H9.5L7.8 20H4.2l1.9-7.5H3a1 1 0 0 1-1-1V7.5a1 1 0 0 1 1-1Zm6.6 5.2-.5 1.3h2.6l.5-1.3H9.6Z"/>',
  fence:
    '<path fill-rule="evenodd" d="M6.5 4h11L22 9.5 12 21 2 9.5 6.5 4Zm1.7 2-2.7 3h5L8.2 6Zm3.8 0-1.6 3h3.2L12 6Zm3.8 0L13.5 9h5l-2.7-3ZM11 11H5.6L11 17.5V11Zm2 0v6.5L18.4 11H13Z"/>',
  gas:
    '<path fill-rule="evenodd" d="M4 3.5A1.5 1.5 0 0 1 5.5 2h8A1.5 1.5 0 0 1 15 3.5V10h1.5A2.5 2.5 0 0 1 19 12.5V16a1 1 0 0 0 2 0v-5.2l-2-2 1.2-1.2 2.4 2.4c.25.25.4.6.4.95V16a3 3 0 0 1-6 0v-3.5a.5.5 0 0 0-.5-.5H15v8h1v2H3v-2h1V3.5ZM6.5 5v5h6V5h-6Z"/>',
  modshop:
    '<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="2.6 1.6"/><circle cx="12" cy="12" r="6.3" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M8.3 14.2l.9-2.6a1.2 1.2 0 0 1 1.1-.8h3.4a1.2 1.2 0 0 1 1.1.8l.9 2.6v2.3h-1.3v-1H9.6v1H8.3v-2.3Z"/>',
  carwash:
    '<path d="M12 1.8c1.7 2.2 2.6 3.6 2.6 4.6a2.6 2.6 0 0 1-5.2 0c0-1 .9-2.4 2.6-4.6Z"/><path fill-rule="evenodd" d="M5.5 14 7 10.6A2 2 0 0 1 8.8 9.4h6.4A2 2 0 0 1 17 10.6l1.5 3.4H20a1 1 0 0 1 1 1v4.5h-2V21h-2.5v-1.5h-9V21H5v-1.5H3V15a1 1 0 0 1 1-1h1.5Zm2.2 0h8.6l-.9-2.4H8.6l-.9 2.4Zm-.2 3.6a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4Zm9 0a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4Z"/>',
  clothes:
    '<path d="M8.5 3.5 4 5.5 2 10.5l3.5 1.5 1-2.5V21h11V9.5l1 2.5 3.5-1.5-2-5-4.5-2a3.6 3.6 0 0 1-7 0Z"/>',
  hair:
    '<path d="M19.8 4.2 9.4 14.6l1.7 1.7L21.5 5.9a1.2 1.2 0 0 0-1.7-1.7Z"/><path d="M19.8 19.8 12.8 12.8l1.7-1.7 7 7a1.2 1.2 0 0 1-1.7 1.7Z"/><path d="M11.1 11.1 9.4 9.4 11.1 7.7l1.7 1.7-1.7 1.7Z"/><path fill-rule="evenodd" d="M6.5 4a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Zm0 1.8a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8ZM6.5 13.6a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Zm0 1.8a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8Z"/>',
  tattoo:
    '<path d="M12 20.8 4.3 13.1a4.7 4.7 0 0 1 6.6-6.7L12 7.5l1.1-1.1a4.7 4.7 0 0 1 6.6 6.7L12 20.8Z"/><path stroke="__TILE__" stroke-width="1.1" d="M2 10.4h20v3.6H2z"/>',
  shop:
    '<path d="M9.4 3.2 6.2 8.5H3v2.6h1.2l1.7 8.3A1.9 1.9 0 0 0 7.8 21h8.4a1.9 1.9 0 0 0 1.9-1.6l1.7-8.3H21V8.5h-3.2l-3.2-5.3-1.8 1.1 2.5 4.2H8.5L11 4.3 9.4 3.2Z"/><path fill="__TILE__" d="M8.6 12.6h1.6v5.4H8.6zm2.6 0h1.6v5.4h-1.6zm2.6 0h1.6v5.4h-1.6z"/>',
  electronics:
    '<path d="M4.5 14v-2a7.5 7.5 0 0 1 15 0v2" fill="none" stroke="currentColor" stroke-width="2.2"/><rect x="3" y="12.8" width="4.6" height="7.6" rx="1.6"/><rect x="16.4" y="12.8" width="4.6" height="7.6" rx="1.6"/>',
  food:
    '<path d="M5 2.5v6.5a3 3 0 0 0 2 2.8V21.5h2.5v-9.7a3 3 0 0 0 2-2.8V2.5H9.8v5H8.9v-5H7.6v5H6.7v-5H5Zm11.5 0A3.5 3.5 0 0 0 13 6v6.5h2.5v9H18V2.5h-1.5Z"/>',
  bar:
    '<path d="M3 3.5h18l-7.7 9.2v6.8h3.7v2H7v-2h3.7v-6.8L3 3.5Z"/>',
  nightclub:
    '<path d="M19 3 9 5.2v10.6a3.2 3.2 0 1 0 2 3V9.6l6-1.3v5.5a3.2 3.2 0 1 0 2 3V3Z"/>',
  stripclub:
    '<path d="M4.5 6.5 7 5.5l4.2 6.8c.9 1.4 2.4 2.2 4 2.2h3.3c1.6 0 2.5 1 2.5 2.4v1.6H11.8c-2 0-3.8-1-4.8-2.8L6 14v4.5H4.2V9.8c0-1.3.1-2.4.3-3.3Z"/>',
  racetrack:
    '<path fill-rule="evenodd" d="M4.5 3v18.5H7V14h12.5V4H7V3H4.5ZM7 6h3v3H7V6Zm6 0h3v3h-3V6Zm-3 3h3v3h-3V9Zm6 0h2v3h-2V9Z"/>',
  sport:
    '<path fill-rule="evenodd" d="M6 3.5h12V6h3v3.5a4.5 4.5 0 0 1-4.2 4.5 5.8 5.8 0 0 1-3.6 2.8V19h3.3v2.5h-9V19h3.3v-2.2A5.8 5.8 0 0 1 7.2 14 4.5 4.5 0 0 1 3 9.5V6h3V3.5ZM4.8 7.8v1.7a2.6 2.6 0 0 0 1.4 2.3V7.8H4.8Zm13 0v4a2.6 2.6 0 0 0 1.4-2.3V7.8h-1.4Z"/>',
  gym:
    '<path d="M2 9.5h2.2v5H2v-5Zm3.2-2.5h2.6v10H5.2V7Zm3.6 3.7h6.4v2.6H8.8v-2.6ZM16.2 7h2.6v10h-2.6V7Zm3.6 2.5H22v5h-2.2v-5Z"/>',
  airport:
    '<path d="M12 2c.9 0 1.6.7 1.6 1.6V9l7.4 4.2v2.1l-7.4-2.1v4.7l2.5 1.8V21.5L12 20.3 7.9 21.5v-1.8l2.5-1.8v-4.7L3 15.3v-2.1L10.4 9V3.6C10.4 2.7 11.1 2 12 2Z"/>',
  marina:
    '<path fill-rule="evenodd" d="M12 2.5a2.7 2.7 0 1 0 1.1 5.1V9.5H9.2v2h1.7v7a5.6 5.6 0 0 1-4.7-4l1.3-.2-2.8-3.1-2 3.7 1.3-.2A7.8 7.8 0 0 0 12 21.5a7.8 7.8 0 0 0 8-6.8l1.3.2-2-3.7-2.8 3.1 1.3.2a5.6 5.6 0 0 1-4.7 4v-7h1.7v-2h-3.9V7.6A2.7 2.7 0 0 0 12 2.5Zm0 1.7a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z"/>',
  transit:
    '<path fill-rule="evenodd" d="M6.5 3A2.5 2.5 0 0 0 4 5.5v11A2.5 2.5 0 0 0 6.5 19h.7l-1.7 2.5H8l1.3-2.5h5.4l1.3 2.5h2.5L16.8 19h.7a2.5 2.5 0 0 0 2.5-2.5v-11A2.5 2.5 0 0 0 17.5 3h-11ZM6.5 6.5h11v5.5h-11V6.5ZM8 16.5a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6Zm8 0a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6Z"/>',
  police:
    '<path fill-rule="evenodd" d="M12 2.2 4 5.4v6.2c0 4.9 3.4 9.1 8 10.4 4.6-1.3 8-5.5 8-10.4V5.4L12 2.2Zm0 4.4 1.1 2.4 2.6.3-1.9 1.8.5 2.6-2.3-1.3-2.3 1.3.5-2.6-1.9-1.8 2.6-.3L12 6.6Z"/>',
  hospital:
    '<path d="M5.5 3.5h3.4v6.7h6.2V3.5h3.4v17h-3.4v-6.9H8.9v6.9H5.5v-17Z"/>',
  event:
    '<path d="M13.2 2 4.5 13.3h6.2L9.8 22l9.7-11.8h-6.3L13.2 2Z"/>',
  enterable:
    '<path fill-rule="evenodd" d="M5 3h12a1 1 0 0 1 1 1v16h2v2H4v-2h1V3Zm9 2H7v15h7V5Zm-2 6.5a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2Z"/>',
  landmark:
    '<path d="M12 2.4 14.9 8.4l6.6.9-4.8 4.6 1.2 6.6L12 17.3l-5.9 3.2 1.2-6.6L2.5 9.3l6.6-.9L12 2.4Z"/>',
  building:
    '<path d="M12 3 21 12l-9 9-9-9 9-9Z"/>',
  grocery:
    '<path d="M9.4 3.2 6.2 8.5H3v2.6h1.2l1.7 8.3A1.9 1.9 0 0 0 7.8 21h8.4a1.9 1.9 0 0 0 1.9-1.6l1.7-8.3H21V8.5h-3.2l-3.2-5.3-1.8 1.1 2.5 4.2H8.5L11 4.3 9.4 3.2Z"/><path fill="__TILE__" d="M8.6 12.6h1.6v5.4H8.6zm2.6 0h1.6v5.4h-1.6zm2.6 0h1.6v5.4h-1.6z"/>',
  jewelry:
    '<path d="M8.6 2.5h6.8l2.1 2.8L12 9.6 6.5 5.3l2.1-2.8Z"/><path fill-rule="evenodd" d="M12 8.6a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm0 2.3a4.2 4.2 0 1 1 0 8.4 4.2 4.2 0 0 1 0-8.4Z"/>',
  bank:
    '<path d="M12 2.5 20.5 7.2V9h-17V7.2L12 2.5Z"/><circle cx="12" cy="6.3" r="1" fill="__TILE__"/><path d="M4.5 10.5h2.4v6.8H4.5zM17.1 10.5h2.4v6.8h-2.4z"/><text x="12" y="16.9" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="8.5">$</text><path d="M3.5 18.6h17v1.6h-17zM6 21.2h12v1H6z"/>',
  pawn:
    '<path d="M3 2.5h18v2H3v-2Z"/><path d="M11.2 4.5h1.6v2.2h-1.6V4.5ZM5.7 4.5h1.6v6.6H5.7V4.5Zm11 0h1.6v6.6h-1.6V4.5Z"/><circle cx="12" cy="10" r="3.4"/><circle cx="6.5" cy="15.2" r="3.4"/><circle cx="17.5" cy="15.2" r="3.4"/>',
  liquor:
    '<path d="M10 2h4v4.3c1.8.9 3 2.7 3 4.7v9a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 7 20v-9c0-2 1.2-3.8 3-4.7V2Z"/>',
  pharmacy:
    '<path fill-rule="evenodd" d="M14.6 3.4a4.9 4.9 0 0 1 6.9 6.9L10.3 21.5a4.9 4.9 0 0 1-6.9-6.9L14.6 3.4Zm-5.1 8.2-4.6 4.6a2.6 2.6 0 0 0 3.7 3.7l4.6-4.6-3.7-3.7Z"/>',
  spray:
    '<path d="M3 13h7.5v8H3z"/><path d="M12.5 6.5 19.8 3v8.5l-7.3-3.4V6.5Z"/><path d="M14 9.5h2.2v3.2H14z"/><circle cx="9.8" cy="6.2" r="1"/><circle cx="7.6" cy="8.4" r="1"/><circle cx="10.4" cy="9.6" r="0.9"/>',
  loans:
    '<path d="M2.5 14.5h4l3.6 2.2h5.3a1.3 1.3 0 0 1 0 2.6H10v.9h6.6l4.4-3.2a1.4 1.4 0 0 1 1.8 2.1l-5.6 4.4H2.5v-9Z"/><circle cx="14.5" cy="7.5" r="5.5"/><path fill="__TILE__" d="M13.9 3.9h1.2v.8c.9.1 1.5.7 1.6 1.5h-1.3c-.1-.3-.4-.5-.9-.5s-.8.2-.8.5.3.4 1.1.6c1.2.3 1.9.7 1.9 1.6 0 .8-.6 1.4-1.6 1.5v.8h-1.2v-.8c-1-.1-1.7-.7-1.7-1.6h1.3c.1.4.4.6 1 .6.5 0 .8-.2.8-.5s-.3-.4-1.2-.7c-1.1-.3-1.8-.7-1.8-1.5s.6-1.3 1.6-1.5v-.8Z"/>',
  garage:
    '<path fill-rule="evenodd" d="M3 21V8.5L12 3l9 5.5V21h-2.5V11h-13v10H3Z"/><path d="M7 12.2h10v1.8H7zm0 3h10v1.8H7zm0 3h10v1.8H7z"/>',
  arcade:
    '<circle cx="12" cy="5.2" r="2.8"/><path d="M11 7h2v7h-2zM4 14h16l1 6.5H3z"/>',
  mystery:
    '<path d="M12 2.8c-3.1 0-5.2 1.9-5.4 4.8h3c.1-1.3 1-2.1 2.4-2.1 1.4 0 2.3.8 2.3 2 0 1-.5 1.6-1.7 2.4-1.6 1-2.3 2-2.2 3.8v.9h2.9v-.8c0-1.1.4-1.6 1.8-2.5 1.5-1 2.4-2.2 2.4-4 0-2.6-2.2-4.5-5.5-4.5Zm-1.7 13.9h3.3V20h-3.3v-3.3Z"/>',
  fishing:
    '<path fill-rule="evenodd" d="M2.5 12c2.6-3.6 6-5.4 9.6-5.4 3.2 0 5.7 1.6 7.4 3.8L21.5 7v10l-2-3.4c-1.7 2.2-4.2 3.8-7.4 3.8-3.6 0-7-1.8-9.6-5.4Zm5.8-1.4a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z"/>',
  golf:
    '<path d="M8 2.5h1.8v1l8 3.7-8 3.7V18H8V2.5Z"/><ellipse cx="9" cy="19.5" rx="6.5" ry="2"/>',
  pool:
    '<path fill-rule="evenodd" d="M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19Zm0 5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Z"/><circle cx="12" cy="10.3" r="1.3"/><circle cx="12" cy="13.6" r="1.6"/>',
  range:
    '<path fill-rule="evenodd" d="M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19Zm0 2.5a7 7 0 1 1 0 14 7 7 0 0 1 0-14Zm0 2.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Zm0 2.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z"/>',
  carmeet:
    '<path fill-rule="evenodd" d="M5.2 7.2C5.6 6 6.6 5.2 7.9 5.2h8.2c1.3 0 2.3.8 2.7 2l1.4 4.1c.9.4 1.8 1.3 1.8 2.5V18h-2.5v1.8h-3V18H7.4v1.8h-3V18H2v-4.2c0-1.2.9-2.1 1.8-2.5l1.4-4.1Zm2.5.6-1.1 3.4h10.8l-1.1-3.4H7.7ZM5.8 13.2a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Zm12.4 0a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Z"/><circle cx="8" cy="2.4" r="1.1"/><circle cx="12" cy="2.4" r="1.1"/><circle cx="16" cy="2.4" r="1.1"/>',
  animal:
    '<ellipse cx="12" cy="15.5" rx="4.6" ry="4"/><ellipse cx="5.8" cy="10" rx="1.9" ry="2.4"/><ellipse cx="18.2" cy="10" rx="1.9" ry="2.4"/><ellipse cx="9.2" cy="5.6" rx="1.9" ry="2.4"/><ellipse cx="14.8" cy="5.6" rx="1.9" ry="2.4"/>',
  weapon:
    '<path d="M3 19.4 14.6 7.8l1.6 1.6L4.6 21 3 19.4Zm12.6-12.6L19.8 2.6c.9.9 1.6 2.4 1.6 3.6l-4.2 2.2-1.6-1.6Z"/><path d="M13.8 10.6 15.4 9l2.1 2.1-1.6 1.6z"/>',
  busstop:
    '<path fill-rule="evenodd" d="M5 3h14a1.5 1.5 0 0 1 1.5 1.5V18H19v2.5h-3V18H8v2.5H5V18H3.5V4.5A1.5 1.5 0 0 1 5 3Zm1 2.5v6h12v-6H6Zm1.5 8.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Zm9 0a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z"/>',
  contactcar:
    '<path fill-rule="evenodd" d="M5.2 7.2C5.6 6 6.6 5.2 7.9 5.2h8.2c1.3 0 2.3.8 2.7 2l1.4 4.1c.9.4 1.8 1.3 1.8 2.5V18h-2.5v1.8h-3V18H7.4v1.8h-3V18H2v-4.2c0-1.2.9-2.1 1.8-2.5l1.4-4.1Zm2.5.6-1.1 3.4h10.8l-1.1-3.4H7.7ZM5.8 13.2a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Zm12.4 0a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Z"/>',
  evcharger:
    '<path fill-rule="evenodd" d="M4 4h16v16H4V4Zm9.5 1.8L7.6 13h3.8l-1 5.2 6-7.5h-3.9l1-4.9Z"/>',
  vehicle:
    '<path fill-rule="evenodd" d="M5.2 7.2C5.6 6 6.6 5.2 7.9 5.2h8.2c1.3 0 2.3.8 2.7 2l1.4 4.1c.9.4 1.8 1.3 1.8 2.5V18h-2.5v1.8h-3V18H7.4v1.8h-3V18H2v-4.2c0-1.2.9-2.1 1.8-2.5l1.4-4.1Zm2.5.6-1.1 3.4h10.8l-1.1-3.4H7.7ZM5.8 13.2a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Zm12.4 0a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Z"/>',
  card:
    '<path fill-rule="evenodd" d="M6.5 2.5h11a1.5 1.5 0 0 1 1.5 1.5v16a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 20V4a1.5 1.5 0 0 1 1.5-1.5Zm5.5 5.2-3 4.3 3 4.3 3-4.3-3-4.3Z"/>',
  streetart:
    '<path d="M8 8h7a1 1 0 0 1 1 1v12H7V9a1 1 0 0 1 1-1Zm1.5-3h4v2h-4zM15 3.2h1.8V5H15zM18 2h1.6v1.6H18zM18 5h1.6v1.6H18z"/>',
  flamingo:
    '<circle cx="15" cy="4.5" r="2"/><path d="M16.8 4.2 20 5.4l-3 1.3z"/><path d="M14 6.2c-.4 1.6.5 2.6 1 3.6.6 1.3-.4 2.4-1.8 2.4H9.4a4 4 0 0 0 0 8h.6l-1.5 1.8h2l1.3-1.8h.6a4.6 4.6 0 0 0 4.2-6.4c-.4-1-.9-1.6-.8-2.5.1-1 .9-1.7.5-3.6l-2.3-1.5Z"/>',
  doubloon:
    '<path fill-rule="evenodd" d="M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19Zm0 4 1.6 3.4 3.7.4-2.8 2.5.8 3.7L12 14.7l-3.3 1.8.8-3.7-2.8-2.5 3.7-.4L12 6.5Z"/>',
  treasure:
    '<path fill-rule="evenodd" d="M4 9a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v1H4V9Zm0 2.5h16V20H4v-8.5Zm6.5 1.5v3h3v-3h-3Z"/>',
  watch:
    '<path fill-rule="evenodd" d="M8.5 2h7l.8 3.6a7 7 0 0 1 0 12.8L15.5 22h-7l-.8-3.6a7 7 0 0 1 0-12.8L8.5 2ZM12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Zm-.8 1.5h1.6v3.2l2 1.4-.9 1.3-2.7-1.9V9Z"/>',
  meditation:
    '<circle cx="12" cy="5" r="2.3"/><path d="M12 8.5c-1.7 0-3 1.3-3 3v2.5l-4.5 2.2.8 1.6 4.4-1.6h4.6l4.4 1.6.8-1.6L15 14v-2.5c0-1.7-1.3-3-3-3ZM4 19h16v2H4z"/>',
  meteorite:
    '<circle cx="9.5" cy="14.5" r="6"/><path d="M14.6 8.4 20.3 2.7l1 1-5.7 5.7zM17 11.6l4.3-4.3 1 1-4.3 4.3zM11.4 6l4.3-4.3 1 1-4.3 4.3z"/>',
  mural:
    '<path fill-rule="evenodd" d="M2.5 4h19v16h-19V4Zm2 2v12h15V6h-15Zm1.5 10 3.5-4.5 2.5 3 2-2.5L17.5 16H6Zm9.5-8.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z"/>',
  playlist:
    '<path d="M9 4.5 20 2.5v12.3a3 3 0 1 1-2-2.8V6.8l-7 1.3v8.7a3 3 0 1 1-2-2.8V4.5Z"/>',
  reading:
    '<path d="M3 4.5c3-.6 5.8-.2 8 1.4V20c-2.2-1.4-5-1.8-8-1.2V4.5Zm18 0c-3-.6-5.8-.2-8 1.4V20c2.2-1.4 5-1.8 8-1.2V4.5Z"/>',
  magazine:
    '<path fill-rule="evenodd" d="M5 2.5h12l2 2v17H5V2.5Zm2.5 3v2h9v-2h-9Zm0 4v6.5h5V9.5h-5Zm6.5 0V11h2.5V9.5H14Zm0 3V14h2.5v-1.5H14Zm-6.5 5V19h9v-1.5h-9Z"/>',
  scoop:
    '<path fill-rule="evenodd" d="M2 7h20v11H2V7Zm2.5 2v7h1.6V9H4.5Zm3.5 0v7h1.6V9H8Zm3.5 0v7h1.6V9h-1.6Zm3.5 0v7h1.6V9H15Zm3.4 0v7H20V9h-1.6Z"/>',
  underwater:
    '<circle cx="9" cy="4.8" r="1.6"/><circle cx="13" cy="7.8" r="1.2"/><circle cx="10.5" cy="10.4" r="0.9"/><path d="M2 14.5c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5V16c-2 0-2 1.5-4 1.5s-2-1.5-4-1.5-2 1.5-4 1.5-2-1.5-4-1.5-2 1.5-4 1.5v-1.5Zm0 4.5c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5v1.5c-2 0-2 1.5-4 1.5s-2-1.5-4-1.5-2 1.5-4 1.5-2-1.5-4-1.5-2 1.5-4 1.5V19Z"/>',
  waink:
    '<path fill-rule="evenodd" d="M8.5 4h7l1.5 2.5h3.5A1.5 1.5 0 0 1 22 8v10.5a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5V8a1.5 1.5 0 0 1 1.5-1.5H7L8.5 4ZM12 9a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z"/>',
  contact:
    '<circle cx="12" cy="7" r="4"/><path d="M4 20.5c0-4.1 3.6-7 8-7s8 2.9 8 7v.5H4v-.5Z"/>',
  compound:
    '<path fill-rule="evenodd" d="M12 2.5c-4.2 0-7 3.2-7 7.6v5.4c0 3.6 3 6 7 6s7-2.4 7-6v-5.4c0-4.4-2.8-7.6-7-7.6Zm-4.6 7.8h9.2v2.6H7.4v-2.6Zm2.6 5.6h4v2.2h-4v-2.2Z"/>',
  illegal:
    '<path fill-rule="evenodd" d="M12 2.5c-4.2 0-7 3.2-7 7.6v5.4c0 3.6 3 6 7 6s7-2.4 7-6v-5.4c0-4.4-2.8-7.6-7-7.6Zm-4.6 7.8h9.2v2.6H7.4v-2.6Zm2.6 5.6h4v2.2h-4v-2.2Z"/>',
  safe:
    '<path fill-rule="evenodd" d="M3.5 3h17v16.5H19V21h-3v-1.5H8V21H5v-1.5H3.5V3ZM12 7a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0 1.8a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4Z"/>',
  towatm:
    '<path fill-rule="evenodd" d="M6 9h12v12H6V9Zm2 2v3h8v-3H8Zm1 5v1.5h6V16H9Z"/><path d="M11.3 1.5h1.4v3.8a1.9 1.9 0 1 1-3.6.9h1.4a.6.6 0 0 0 .8.4V1.5Z"/>',
  atm:
    '<path fill-rule="evenodd" d="M4 3h16v18H4V3Zm2.5 2.5v4h11v-4h-11Zm1.5 7v2h3v-2H8Zm5 0v2h3v-2h-3Zm-5 3.5v2h3v-2H8Zm5 0v2h3v-2h-3Z"/>',
  basejump:
    '<path d="M2 11a10 6.5 0 0 1 20 0H2Z"/><path d="M3.2 11.7 11 18.5h2l7.8-6.8-1-.8-7 6.2h-1.6l-7-6.2z"/><rect x="10.5" y="18" width="3" height="4" rx="1"/>',
  drone:
    '<path d="M9.5 10h5v4h-5zM3.5 7h6v1.6h-6zM14.5 7h6v1.6h-6zM3.5 15.4h6V17h-6zM14.5 15.4h6V17h-6zM5.8 8h1.4v8H5.8zM16.8 8h1.4v8h-1.4z"/>',
  knifeflight:
    '<path d="M2 3h2.5v18H2zM19.5 3H22v18h-2.5z"/><path d="M12 5c.6 0 1 .4 1 1v4l4.5 2.6V14L13 12.8v3.4l1.6 1.2V19L12 18.2 9.4 19v-1.6l1.6-1.2v-3.4L6.5 14v-1.4L11 10V6c0-.6.4-1 1-1Z"/>',
  race: '<path fill-rule="evenodd" d="M4.5 3v18.5H7V14h12.5V4H7V3H4.5ZM7 6h3v3H7V6Zm6 0h3v3h-3V6Zm-3 3h3v3h-3V9Zm6 0h2v3h-2V9Z"/>',
  stunt:
    '<path d="M2 20.5 13 13v7.5H2Z"/><path d="M13.6 9.6c2.5-4 6.4-5 8.4-4.6l-.3 1.6c-1.6-.3-5 .6-7.2 4l-.9-1Z"/><path d="M18.8 3.2 22.6 5l-2.7 3.2z"/>',
  bridge:
    '<path d="M2 9h20v2.2h-2v9.3h-2.5v-4.3a5.5 5.5 0 0 0-11 0v4.3H4v-9.3H2V9Z"/><path d="M2 5.5h20v1.6H2z"/>',
  fire:
    '<path fill-rule="evenodd" d="M2 8.5h11.5V6.5h3.2l3.8 4.6H22v5.4H2V8.5Zm13.2 0v2.8h3.6L16.5 8.5h-1.3Z"/><path d="M3 4.5h9.5v1.4H3z"/><circle cx="6.5" cy="17.5" r="2.4"/><circle cx="17.5" cy="17.5" r="2.4"/><circle cx="6.5" cy="17.5" r="0.9" fill="__TILE__"/><circle cx="17.5" cy="17.5" r="0.9" fill="__TILE__"/>',
  tower:
    '<path fill-rule="evenodd" d="M5.5 3h13l-1.8 5.5H7.3L5.5 3Zm2.4 1.6.8 2.3h6.6l.8-2.3H7.9Z"/><path d="M10.2 9.5h3.6v10h3.2V21H7v-1.5h3.2v-10Z"/>',
  prison:
    '<path d="M3.5 3h17v2.2h-17zM3.5 18.8h17V21h-17zM5 5h2v14H5zM9 5h2v14H9zM13 5h2v14h-2zM17 5h2v14h-2z"/>',
  civic:
    '<path d="M12 2.5 21.5 8v1.5h-19V8L12 2.5ZM4 11h2.5v7H4zM8.5 11H11v7H8.5zM13 11h2.5v7H13zM17.5 11H20v7h-2.5zM2.5 19.5h19V21h-19z"/>',
  drop_randy:
    '<text x="10.6" y="15.4" text-anchor="middle" font-family="Arial Narrow, Roboto Condensed, Arial, sans-serif" font-weight="700" font-size="9" letter-spacing="-0.4" fill="#0d1f12">RK</text><text x="19.2" y="8" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="7" fill="#0d1f12">$</text>',
  drop_moses:
    '<text x="10.6" y="15.4" text-anchor="middle" font-family="Arial Narrow, Roboto Condensed, Arial, sans-serif" font-weight="700" font-size="9" letter-spacing="-0.4" fill="#0d1f12">MW</text><text x="19.2" y="8" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="7" fill="#0d1f12">$</text>',
  drop_tyrone:
    '<text x="10.6" y="15.4" text-anchor="middle" font-family="Arial Narrow, Roboto Condensed, Arial, sans-serif" font-weight="700" font-size="9" letter-spacing="-0.4" fill="#0d1f12">TR</text><text x="19.2" y="8" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="7" fill="#0d1f12">$</text>',
  drop_yasmani:
    '<text x="10.6" y="15.4" text-anchor="middle" font-family="Arial Narrow, Roboto Condensed, Arial, sans-serif" font-weight="700" font-size="9" letter-spacing="-0.4" fill="#0d1f12">YC</text><text x="19.2" y="8" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="7" fill="#0d1f12">$</text>',
  drop_dunk:
    '<path fill="#0d1f12" d="M3.5 8.5h11.5a1.5 1.5 0 0 1 1.5 1.5v5h2.5v1.4h-4.5v-1.2H6.8a1.7 1.7 0 0 1-3.3 0H3V9a.5.5 0 0 1 .5-.5Zm1.5 1.6v2.6h2.3v-2.6H5Zm3.5 0v4.4h2V10.1h-2Zm3.2 0v2.6H14v-2.6h-2.3Z"/><text x="19.2" y="8" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="7" fill="#0d1f12">$</text>',
  op_kolt:
    '<circle cx="12" cy="12" r="10"/><text x="12" y="17" font-family="Georgia, Times New Roman, serif" font-weight="700" text-anchor="middle" font-size="14" fill="__TILE__">K</text><path d="M5.5 18.5 18.5 5.5" stroke="__TILE__" stroke-width="1.6"/>',
  op_guardia:
    '<path d="M8.2 3.2c.8-.9 2.2-.8 2.7.2.7-.4 1.6-.1 1.8.7l-.9.6c.6.6.7 1.5.3 2.2l1.4.9-1.7.4c.2 1.4.9 2.6 2 3.4l1.9-3.6c1-1.9 3.1-2.8 5.1-2.2-1.4.7-2.2 1.8-2.4 3.2 1.3-.5 2.6-.2 3.5.7-1.7.1-2.8.9-3.3 2.2-.9 2.9-3.3 5-6.3 5.3v2.2h1.6v1.2H9.5V20h1.2v-2.4c-3.2-.9-5.2-3.8-4.9-7.1l.4-3.6-1.8-.6 1.5-1.2c.3-.8 1.1-1.4 2.3-1.9Z"/>',
  op_san4san:
    '<text x="12" y="20.5" font-family="Georgia, Times New Roman, serif" font-weight="700" text-anchor="middle" font-size="24" font-style="italic">S</text><path d="M16.5 3.5c1.6.2 2.6 1.1 2.6 2.3l-1.4-.6z"/>',
  op_ptt:
    '<path d="M7 2.5 17 9.5M17 2.5 7 9.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><text x="12" y="20.5" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="9.5" letter-spacing="-0.5">PTT</text>',
  op_m7:
    '<rect x="1.5" y="5" width="21" height="14" rx="1.5"/><text x="12" y="16.5" font-family="Georgia, Times New Roman, serif" font-weight="700" text-anchor="middle" font-size="11" fill="__TILE__">M7</text>',
  op_kingfishers:
    '<path d="M1.5 15.8c3-2.4 6.2-3.3 9.8-3.3h7c1.7 0 3 1.1 3 2.4 0 1.4-1.3 2.5-3 2.5h-6.1l-1.6 1.7H7.8l1.1-1.7H5.2L1.5 15.8Z"/><path d="M8 12 8.6 7.5l2.3 2.1 1.5-3.2 1.5 3.2 2.3-2.1.6 4.5Z"/><circle cx="18" cy="14.3" r="1" fill="__TILE__"/>',
  op_polilla:
    '<path d="M12 7c.6 0 1 .5 1 1.2v9.3c0 .7-.4 1.2-1 1.2s-1-.5-1-1.2V8.2C11 7.5 11.4 7 12 7Z"/><path d="M11 9.5C8.5 5.5 4.5 4 2 5c.3 3.5 2.4 6.2 5.5 6.8C5 12.5 3.5 14.5 4 17c2.3.3 5.2-1.4 7-4.5ZM13 9.5C15.5 5.5 19.5 4 22 5c-.3 3.5-2.4 6.2-5.5 6.8 2.5.7 4 2.7 3.5 5.2-2.3.3-5.2-1.4-7-4.5Z"/><path d="M11.4 7 9.8 4.2M12.6 7l1.6-2.8" stroke="currentColor" stroke-width=".9" fill="none"/>',
  op_finalchapter:
    '<path d="M12 1.5C9 5 4.5 8.5 4.5 14a7.5 7.5 0 0 0 15 0c0-5.5-4.5-9-7.5-12.5Z"/><ellipse cx="12" cy="14.2" rx="4.3" ry="4.9" fill="__TILE__"/><circle cx="10.3" cy="13.1" r="1.25"/><circle cx="13.7" cy="13.1" r="1.25"/><path d="M9.3 16.1h5.4l-.7 1.8h-4z"/><path d="M11.1 16.1v1.8M12.9 16.1v1.8" stroke="__TILE__" stroke-width=".55"/>',
  bigbank:
    '<path d="M12 2.5 21.5 7.2V9h-19V7.2L12 2.5Z"/><circle cx="12" cy="6.3" r="1" fill="__TILE__"/><path d="M3 10.5h1.7v6.8H3zM6 10.5h1.7v6.8H6zM16.3 10.5H18v6.8h-1.7zM19.3 10.5H21v6.8h-1.7z"/><text x="12" y="16.9" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="8.5">$</text><path d="M2.5 18.6h19v1.6h-19zM5 21.2h14v1H5z"/>',
};

/** GTA VI 雷达剪影高对比实机配色（白 / 珊瑚粉 / 琥珀金 / 海湾青 / 执法蓝） */
export const BLIP_COLORS: Record<BlipIconType, string> = {
  safehouse: '#ff3b8d',
  hotel: '#fb7185',
  gun: '#f43f5e',
  fence: '#f97316',
  gas: '#fb923c',
  modshop: '#fb923c',
  carwash: '#38bdf8',
  clothes: '#f8fafc',
  hair: '#f8fafc',
  tattoo: '#f8fafc',
  shop: '#38bdf8',
  electronics: '#38bdf8',
  food: '#fde047',
  bar: '#e879f9',
  nightclub: '#e879f9',
  stripclub: '#ff3b8d',
  racetrack: '#f8fafc',
  sport: '#4ade80',
  gym: '#4ade80',
  airport: '#f8fafc',
  marina: '#2dd4bf',
  transit: '#60a5fa',
  police: '#3b82f6',
  hospital: '#ef4444',
  event: '#facc15',
  enterable: '#2dd4bf',
  landmark: '#f1f5f9',
  building: '#cbd5e1',
  jewelry: '#67e8f9',
  bank: '#4ade80',
  pawn: '#f59e0b',
  grocery: '#38bdf8',
  liquor: '#a78bfa',
  pharmacy: '#34d399',
  spray: '#f6cdbd',
  loans: '#8fd694',
  garage: '#5fe0c0',
  arcade: '#c3c9d4',
  mystery: '#c3c9d4',
  fishing: '#c3c9d4',
  golf: '#c3c9d4',
  pool: '#c3c9d4',
  range: '#c3c9d4',
  carmeet: '#c3c9d4',
  animal: '#c3c9d4',
  weapon: '#c3c9d4',
  busstop: '#c3c9d4',
  contactcar: '#c3c9d4',
  evcharger: '#c3c9d4',
  vehicle: '#c3c9d4',
  card: '#c3c9d4',
  streetart: '#c3c9d4',
  flamingo: '#c3c9d4',
  doubloon: '#c3c9d4',
  treasure: '#c3c9d4',
  watch: '#c3c9d4',
  meditation: '#c3c9d4',
  meteorite: '#c3c9d4',
  mural: '#c3c9d4',
  playlist: '#c3c9d4',
  reading: '#c3c9d4',
  magazine: '#c3c9d4',
  scoop: '#c3c9d4',
  underwater: '#c3c9d4',
  waink: '#c3c9d4',
  contact: '#c3c9d4',
  compound: '#c3c9d4',
  illegal: '#c3c9d4',
  safe: '#c3c9d4',
  towatm: '#c3c9d4',
  atm: '#c3c9d4',
  basejump: '#c3c9d4',
  drone: '#c3c9d4',
  knifeflight: '#c3c9d4',
  race: '#c3c9d4',
  stunt: '#c3c9d4',
  bridge: '#c3c9d4',
  fire: '#c3c9d4',
  tower: '#c3c9d4',
  prison: '#c3c9d4',
  civic: '#c3c9d4',
  drop_randy: '#bfeccb',
  drop_moses: '#bfeccb',
  drop_tyrone: '#bfeccb',
  drop_yasmani: '#bfeccb',
  drop_dunk: '#bfeccb',
  op_kolt: '#f3dc72',
  op_guardia: '#f3dc72',
  op_san4san: '#f3dc72',
  op_ptt: '#f3dc72',
  op_m7: '#f3dc72',
  op_kingfishers: '#f3dc72',
  op_polilla: '#f3dc72',
  op_finalchapter: '#f3dc72',
  bigbank: '#d3f0cf',
  hidden_money: '#4ade80',
  hidden_drugs: '#3ddbd9',
  hidden_cars: '#f4b740',
  hidden_guns: '#ff5fa2',
  hidden_clue: '#ffffff',
};

/** 用户自定义路标预设色板 */
export const CUSTOM_PIN_COLORS: ReadonlyArray<{ hex: string; labelZh: string }> = [
  { hex: '#ff3b8d', labelZh: '罪城粉' },
  { hex: '#2dd4bf', labelZh: '碧海青' },
  { hex: '#fbbf24', labelZh: '日落金' },
  { hex: '#38bdf8', labelZh: '晴空蓝' },
  { hex: '#e879f9', labelZh: '霓虹紫' },
  { hex: '#fb7185', labelZh: '珊瑚红' },
];

/** 获取指定雷达图标类型对应的实机高对比填充色 */
export function getBlipColor(blipType: BlipIconType): string {
  return BLIP_COLORS[blipType] ?? '#f8fafc';
}

/** 获取 24x24 viewBox 内部 SVG 路径片段 */
export function getBlipSvgInner(blipType: BlipIconType): string {
  return BLIP_SVG_INNER[blipType] ?? BLIP_SVG_INNER.landmark;
}

interface BlipFrame {
  shape: 'square' | 'octagon' | 'circle';
  /** Draw the glyph at full size (lettered contact icons) */
  raw?: boolean;
  /** Map-pin shape with a point at the bottom, like the game's mission markers */
  pin?: boolean;
  tile: string;
  glyph: string;
  /** Draw a plain dot instead of the glyph (no in-game icon exists) */
  plain?: boolean;
}

const CREAM: BlipFrame = { shape: 'square', tile: '#f3efe6', glyph: '#111421' };
const ROBBERY: BlipFrame = { shape: 'octagon', tile: '#d3f0cf', glyph: '#0d1f12', pin: true };
const ACTIVITY: BlipFrame = { shape: 'square', tile: '#a9d8f0', glyph: '#0b1a2a' };
/** Collectibles: pink, so yellow stays for illegal operations only */
const GOLD: BlipFrame = { shape: 'square', tile: '#f6a9cb', glyph: '#2b0f1d' };
const ANIMAL: BlipFrame = { shape: 'square', tile: '#f6a25a', glyph: '#2a1305' };
const EVENT: BlipFrame = { shape: 'square', tile: '#8fd3e8', glyph: '#0b1f2a' };
const DROP: BlipFrame = { shape: 'circle', tile: '#bfeccb', glyph: '#0d1f12', raw: true, pin: true };
const DROP_BOX: BlipFrame = { shape: 'square', tile: '#bfeccb', glyph: '#0d1f12', raw: true };
const ILLEGAL: BlipFrame = { shape: 'octagon', tile: '#f3dc72', glyph: '#15130a', pin: true };
const EASTER: BlipFrame = { shape: 'square', tile: '#c59cf0', glyph: '#1c0f2e' };
const STORY: BlipFrame = { shape: 'square', tile: '#c9a7f5', glyph: '#1c0f2e' };

/** Tile behind each icon, styled like the in-game map menu (own drawings, not game files) */
const BLIP_FRAMES: Partial<Record<BlipIconType, BlipFrame>> = {
  safehouse: { shape: 'square', tile: '#5fe0c0', glyph: '#0b2420' },
  bank: ROBBERY,
  loans: ROBBERY,
  garage: { shape: 'square', tile: '#5fe0c0', glyph: '#0b2420' },
  hotel: CREAM,
  police: { shape: 'square', tile: '#3e6fd8', glyph: '#ffffff' },
  hospital: { shape: 'square', tile: '#e5484d', glyph: '#ffffff' },
  airport: CREAM,
  marina: CREAM,
  jewelry: ROBBERY,
  shop: CREAM,
  grocery: CREAM,
  gun: CREAM,
  pawn: CREAM,
  fence: ROBBERY,
  gas: CREAM,
  carwash: CREAM,
  transit: CREAM,
  clothes: CREAM,
  hair: CREAM,
  tattoo: CREAM,
  electronics: CREAM,
  food: CREAM,
  bar: CREAM,
  liquor: CREAM,
  pharmacy: CREAM,
  modshop: { shape: 'square', tile: '#232838', glyph: '#f3efe6' },
  spray: { shape: 'square', tile: '#f6cdbd', glyph: '#1a1110' },
  racetrack: ACTIVITY,
  sport: ACTIVITY,
  gym: ACTIVITY,
  arcade: ACTIVITY,
  mystery: EASTER,
  fishing: ACTIVITY,
  golf: ACTIVITY,
  pool: ACTIVITY,
  range: ACTIVITY,
  carmeet: ACTIVITY,
  animal: ANIMAL,
  weapon: CREAM,
  busstop: CREAM,
  contactcar: STORY,
  evcharger: CREAM,
  vehicle: CREAM,
  card: GOLD,
  streetart: GOLD,
  flamingo: GOLD,
  doubloon: GOLD,
  treasure: GOLD,
  watch: GOLD,
  meditation: GOLD,
  meteorite: GOLD,
  mural: GOLD,
  playlist: GOLD,
  reading: GOLD,
  magazine: GOLD,
  scoop: GOLD,
  underwater: GOLD,
  waink: GOLD,
  contact: STORY,
  compound: ILLEGAL,
  illegal: ILLEGAL,
  safe: ROBBERY,
  towatm: ROBBERY,
  atm: ROBBERY,
  basejump: ACTIVITY,
  drone: ACTIVITY,
  knifeflight: ACTIVITY,
  race: ACTIVITY,
  stunt: ACTIVITY,
  bridge: ACTIVITY,
  tower: CREAM,
  fire: { shape: 'square', tile: '#f28c38', glyph: '#1f0d02' },
  prison: { shape: 'square', tile: '#7c8597', glyph: '#0e1118' },
  civic: { shape: 'square', tile: '#b9c2d3', glyph: '#1a2030' },
  event: EVENT,
  drop_randy: DROP,
  drop_moses: DROP,
  drop_tyrone: DROP,
  drop_yasmani: DROP,
  drop_dunk: DROP_BOX,
  op_kolt: ILLEGAL,
  op_guardia: ILLEGAL,
  op_san4san: ILLEGAL,
  op_ptt: ILLEGAL,
  op_m7: ILLEGAL,
  op_kingfishers: ILLEGAL,
  op_polilla: ILLEGAL,
  op_finalchapter: ILLEGAL,
  bigbank: ROBBERY,
  hidden_money: { shape: 'circle', tile: '#4ade80', glyph: '#06210f' },
  hidden_drugs: { shape: 'circle', tile: '#3ddbd9', glyph: '#042322' },
  hidden_cars: { shape: 'circle', tile: '#f4b740', glyph: '#271a02' },
  hidden_guns: { shape: 'circle', tile: '#ff5fa2', glyph: '#2b0718' },
  hidden_clue: { shape: 'circle', tile: '#ffffff', glyph: '#111421' },
};

const MUTED_COLOR = '#64748b';

const PIN_OUTLINE = 'stroke="#060a14" stroke-width="1.2" stroke-linejoin="round"';

function pinInner(blipType: BlipIconType, frame: BlipFrame, tile: string, glyph: string): string {
  const shape =
    frame.shape === 'octagon'
      ? `<path d="M7.6 1h8.8l5.6 5.6v7.8l-5.6 5.4h-2.2L12 23l-2.2-3.2H7.6L2 14.4V6.6Z" fill="${tile}" ${PIN_OUTLINE}/>`
      : `<path d="M12 1a9.4 9.4 0 0 1 3.3 18.2L12 23l-3.3-3.8A9.4 9.4 0 0 1 12 1Z" fill="${tile}" ${PIN_OUTLINE}/>`;
  const inner = getBlipSvgInner(blipType).split('__TILE__').join(tile);
  if (frame.raw) {
    return `${shape}<g transform="translate(12 10.2) scale(0.86) translate(-12 -12)">${inner}</g>`;
  }
  return `${shape}<g transform="translate(12 10.4) scale(0.6) translate(-12 -12)" fill="${glyph}" color="${glyph}" stroke="none">${inner}</g>`;
}

function framedInner(blipType: BlipIconType, frame: BlipFrame, muted: boolean): string {
  const tile = muted ? '#475569' : frame.tile;
  const glyph = muted ? '#94a3b8' : frame.glyph;
  if (frame.pin) return pinInner(blipType, frame, tile, glyph);
  const shape =
    frame.shape === 'circle'
      ? `<circle cx="12" cy="12" r="11" fill="${tile}" stroke="#060a14" stroke-width="1.3"/>`
      : frame.shape === 'octagon'
      ? `<path d="M7.4 0.8h9.2l6.6 6.6v9.2l-6.6 6.6H7.4L0.8 16.6V7.4Z" fill="${tile}" stroke="#060a14" stroke-width="1.3"/>`
      : `<rect x="0.8" y="0.8" width="22.4" height="22.4" rx="5.2" fill="${tile}" stroke="#060a14" stroke-width="1.3"/>`;
  const inner = frame.plain
    ? '<circle cx="12" cy="12" r="5"/>'
    : getBlipSvgInner(blipType).split('__TILE__').join(tile);
  if (frame.raw) return `${shape}${inner}`;
  return `${shape}<g transform="translate(12 12) scale(0.66) translate(-12 -12)" fill="${glyph}" color="${glyph}" stroke="none">${inner}</g>`;
}

/** Full inner SVG for an icon: a framed tile where the game uses one, else a coloured glyph */
export function getBlipInnerMarkup(blipType: BlipIconType, color?: string): string | null {
  const frame = BLIP_FRAMES[blipType];
  if (!frame) return null;
  return framedInner(blipType, frame, color === MUTED_COLOR);
}

/**
 * 为 Leaflet DivIcon 生成完整 GTA VI 雷达剪影 SVG 字符串。
 * 默认附带暗色描边轮廓（paint-order="stroke fill"），确保纯色剪影在沙滩、公路与深海背景下均锐利可读。
 */
export function getBlipSvgMarkup(
  blipType: BlipIconType,
  size = 20,
  color?: string,
  outlined = true,
): string {
  const framed = getBlipInnerMarkup(blipType, color);
  if (framed) {
    const big = Math.round(size * 1.15);
    return `<svg width="${big}" height="${big}" viewBox="0 0 24 24" aria-hidden="true">${framed}</svg>`;
  }
  const safeColor = escapeHtml(color ?? getBlipColor(blipType));
  const inner = getBlipSvgInner(blipType).split('__TILE__').join('#060a14');
  const strokeAttrs = outlined
    ? ' stroke="#060a14" stroke-width="1.65" stroke-linejoin="round" paint-order="stroke fill"'
    : '';
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${safeColor}" color="${safeColor}"${strokeAttrs} aria-hidden="true">${inner}</svg>`;
}

export interface BlipSvgIconProps {
  blipType: BlipIconType;
  size?: number;
  color?: string;
  outlined?: boolean;
  className?: string;
}

/** React 雷达剪影组件（供 Sidebar 图例、PoiDetailDrawer 与搜索结果使用） */
export function BlipSvgIcon({
  blipType,
  size = 18,
  color,
  outlined = false,
  className,
}: BlipSvgIconProps) {
  const framed = getBlipInnerMarkup(blipType, color);
  if (framed) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        className={className}
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: framed }}
      />
    );
  }
  const inner = getBlipSvgInner(blipType).split('__TILE__').join('#060a14');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color ?? 'currentColor'}
      color={color}
      stroke={outlined ? '#060a14' : 'none'}
      strokeWidth={outlined ? 1.5 : 0}
      strokeLinejoin="round"
      style={outlined ? { paintOrder: 'stroke fill' } : undefined}
      className={className}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: inner }}
    />
  );
}
