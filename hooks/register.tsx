import type { Register, ThemeMessageRule, ThemeSetArgs, ThemeStyle } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene'

// Palette of duconmang.io.vn: paper #F7F6F2, ink #1D2433, link blue #3157E8,
// and the product colors (teal, indigo, amber, red).
const { theme, problems } = makeColors({
  label: 'duconmang',
  id: 'duconmang',
  roles: { accent: '#3157E8', danger: '#C2362F', success: '#1FA968', warning: '#E0912A', pro: '#4B3FC9' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#F7F6F2',
        'surface-1': '#FBFAF7',
        'surface-2': '#FFFFFF',
        'surface-3': '#FFFFFF',
        'text-primary': '#1D2433',
        'text-secondary': '#3A4252',
        'text-muted': '#5F6676',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1A2030',
        'surface-1': '#1F2637',
        'surface-2': '#242C3E',
        'surface-3': '#262E40',
        'text-primary': '#F3F1EC',
        'text-secondary': '#D3D7DF',
        'text-muted': '#A9B0BE',
      },
    },
  },
})

// Message colors per mode: the user's bubble is the site's ink button,
// Claude's reply is a white product card (lamp-lit navy at night).
theme.inputs.light = {
  ...theme.inputs.light,
  'bg-user-message': '#1D2433',
  'text-user-message': '#FFFFFF',
  'bg-assistant-message': '#FFFFFF',
  'text-assistant-message': '#1D2433',
}
theme.inputs.dark = {
  ...theme.inputs.dark,
  'bg-user-message': '#ECEAE4',
  'text-user-message': '#1D2433',
  'bg-assistant-message': '#232B3D',
  'text-assistant-message': '#F3F1EC',
}

// A product card: rounded 18, top-right corner folded, a short color bar top-left.
// viewBox 120 with 48-unit slices, so the fold and bar stay in the corners.
type Ink = NonNullable<ThemeMessageRule['color']>

function card(fold: Ink, bar: Ink): ThemeMessageRule {
  const paper = 'bg-assistant-message' as const
  return {
    color: 'text-assistant-message',
    backgroundColor: paper,
    padding: 20,
    paddingTop: 34,
    shadow: { x: 0, y: 14, blur: 28, color: '#1D243333' },
    fill: {
      vector: {
        viewBox: 120,
        slice: 48,
        paths: [
          // paper with the corner cut off
          { d: 'M18 0H96L120 24V102A18 18 0 0 1 102 120H18A18 18 0 0 1 0 102V18A18 18 0 0 1 18 0Z', color: paper },
          // the folded corner
          { d: 'M96 0V16A8 8 0 0 0 104 24H120Z', color: fold },
          // the color bar
          { d: 'M23 14H43A3 3 0 0 1 43 20H23A3 3 0 0 1 23 14Z', color: bar },
        ],
      },
    },
  }
}

const STYLE: ThemeStyle = {
  Text: { fontFamily: ['sans'], fontSize: 15, lineHeight: 25 },
  Heading: { fontWeight: 'bold', letterSpacing: -0.5 },
  UserMessage: {
    color: 'text-user-message',
    backgroundColor: 'bg-user-message',
    fontWeight: 'medium',
    radius: 12,
    paddingX: 18,
    paddingY: 12,
    shadow: { x: 0, y: 10, blur: 22, color: '#1D243340' },
  },
  AssistantMessage: [
    card('border-strong', 'fill-primary'), // OfficeLAB: ink
    card('#0B5F67', '#0E7C86'), // NasHubs: teal
    card('#352C96', '#4B3FC9'), // LinkMap Galaxy: indigo
    card('#B36E14', '#E0912A'), // SayBeer: amber
  ],
  ToolUse: {
    fontFamily: ['code'],
    backgroundColor: 'surface-2',
    borderColor: 'border',
    borderWidth: 1,
    radius: 10,
    paddingX: 10,
  },
}

const BASE: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'duconmang-grid', glass: { blur: 10, opacity: 0.72 } },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.log(unpainted)
    }

    try {
      const set = await $.theme.set({ ...BASE, style: STYLE })
      if (!set.isDrawn) {
        $.ui.log(set.reason)
      }
    } catch (error) {
      // An older build without `style`: keep the colors and the grid.
      $.ui.log(String(error))
      await $.theme.set(BASE)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="Giấy kẻ caro với các tín hiệu màu chạy dọc đường lưới" isInteractive />
  })
}
