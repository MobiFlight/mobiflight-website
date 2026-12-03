// Hardware that works with MobiFlight, for the /supported-hardware/ page.
// Source: the device definitions in the MobiFlight Connector repository
// (src/MobiFlightConnector/Boards, Community, Joysticks and MidiBoards) and docs.mobiflight.com.
// When a new device definition ships, add it here.

export type HardwareGroup = {
  vendor: string
  website?: string
  products: string[]
}

const docs = "https://docs.mobiflight.com"

// Boards you flash with the MobiFlight firmware and wire your own devices to
export const boards = [
  { name: "Arduino Mega 2560", note: "and the compact Mega 2560 Pro Mini", docs: `${docs}/boards/recommended/mega-2560-pro-mini/` },
  { name: "Arduino Nano", docs: `${docs}/boards/recommended/arduino-nano/` },
  { name: "Arduino Pro Micro", docs: `${docs}/boards/recommended/pro-micro/` },
  { name: "Arduino Uno", docs: `${docs}/boards/supported/arduino-uno/` },
  { name: "Raspberry Pi Pico", docs: `${docs}/boards/recommended/raspberry-pi-pico/` },
  { name: "Raspberry Pi Pico 2", docs: `${docs}/boards/recommended/raspberry-pi-pico-2/` },
]

// Devices you can wire to a board
export const devices = [
  "Buttons and switches",
  "Rotary encoders",
  "Potentiometers",
  "Input and output shift registers",
  "Multiplexers",
  "LEDs",
  "7-segment displays",
  "LCD displays",
  "Servos",
  "Stepper motors",
  "Relays and MOSFETs",
]

// Ready-made panels that run MobiFlight firmware (community boards)
export const panels: HardwareGroup[] = [
  {
    vendor: "CoreFlightTech",
    website: "https://coreflighttech.com/",
    products: ["A320 FCU", "EFIS", "MCP", "ADF, ATC, COMM and NAV radio panels", "Landing gear panel", "B737 compact overhead panel", "A32X overhead panels"],
  },
  {
    vendor: "Rowsfire",
    website: "https://rowsfire.com/",
    products: ["A113 TCAS/ATC panel", "GD32-based panels"],
  },
  {
    vendor: "miniCOCKPIT",
    website: "https://minicockpit.com/",
    products: ["miniFCU"],
  },
  {
    vendor: "Kav Simulations",
    website: "https://jak-kav.co.uk/",
    products: ["Panels based on Arduino Mega and Raspberry Pi Pico"],
  },
  {
    vendor: "MadMonkey",
    website: "https://shop.mobiflight.com/product/a320-mini-overhead-panel-by-madmonkey/",
    products: ["A320 Mini Overhead Panel"],
  },
  {
    vendor: "GNC255 (open source)",
    website: "https://github.com/MobiFlight/MobiFlight-CustomDevices",
    products: ["GNC255 radio display for Arduino Mega and Raspberry Pi Pico"],
  },
]

// Game controllers with built-in names, and output support (LEDs, displays) where the device has it
export const gameControllers: HardwareGroup[] = [
  {
    vendor: "VKB Sim",
    website: "https://vkb-sim.pro/",
    products: ["Gladiator EVO and NXT joysticks", "S-TECS throttles", "SEM, THQ and FSM.GA modules"],
  },
  {
    vendor: "WinWing / WinCtrl",
    products: ["FCU and EFIS", "MCDU", "PFP-3N, PFP-4 and PFP-7", "PAP3, PDC and PTO2", "ECAM and AGP", "RMP, TCAS and NWS panels", "Ursa Minor throttles and sticks"],
  },
  {
    vendor: "WingFlex",
    website: "https://www.wingflex.com/",
    products: ["FCU Cube", "EFIS Cube", "RMP Cube", "OVHD Cube", "GMP", "DAP500"],
  },
  {
    vendor: "Honeycomb Aeronautical",
    website: "https://flyhoneycomb.com/",
    products: ["Alpha Flight Controls yoke", "Bravo Throttle Quadrant", "Sierra"],
  },
  {
    vendor: "MOZA",
    website: "https://mozaracing.com/mobiflight",
    products: ["MGX1000 Instrument Panel", "MFCD displays (MA3F, MB7F)"],
  },
  { vendor: "Octavi", website: "https://octavi.net/", products: ["Octavi controller"] },
  { vendor: "Thrustmaster", products: ["T.A320 Pilot and Copilot sidesticks"] },
  { vendor: "Logitech / Saitek", products: ["Multi Panel", "Radio Panel", "Switch Panel", "Aviator stick"] },
  { vendor: "Leo Bodnar", products: ["BU0836A and BU0836X interfaces", "AuthentiKit"] },
  { vendor: "IIDB", products: ["A32x steering tillers"] },
  { vendor: "FreeJoy", products: ["FreeJoy-based controllers"] },
]

// MIDI controllers with ready-made definitions
export const midiDevices: HardwareGroup[] = [
  { vendor: "Akai", products: ["MPK mini 3", "MPK mini play", "APC Key 25", "MPD218"] },
  { vendor: "Behringer", products: ["X-TOUCH MINI"] },
  { vendor: "Korg", products: ["nanoKONTROL2"] },
  { vendor: "Intech Studio", products: ["EF44"] },
]
