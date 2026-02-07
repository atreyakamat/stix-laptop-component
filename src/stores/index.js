import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { STYLE_MODES, getStyleMode, applyStyleToSticker } from '../lib/styleModes'
import { LIGHTING_PRESETS, getLightingPreset } from '../lib/lightingPresets'
import { generateMagneticZones } from '../lib/magneticZones'

// Auth Store
export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isAdmin: false,
      isLoading: false,
      error: null,

      login: async (email, password) => {
        set({ isLoading: true, error: null })
        
        // Simulate API call - replace with real auth later
        await new Promise(resolve => setTimeout(resolve, 800))
        
        // Demo users
        if (email === 'admin@stix.com' && password === 'admin123') {
          set({
            user: { id: '1', email, name: 'Admin User', role: 'admin' },
            isAuthenticated: true,
            isAdmin: true,
            isLoading: false
          })
          return { success: true }
        } else if (email && password.length >= 6) {
          set({
            user: { id: '2', email, name: email.split('@')[0], role: 'user' },
            isAuthenticated: true,
            isAdmin: false,
            isLoading: false
          })
          return { success: true }
        } else {
          set({ isLoading: false, error: 'Invalid credentials' })
          return { success: false, error: 'Invalid credentials' }
        }
      },

      signup: async (email, password, name) => {
        set({ isLoading: true, error: null })
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 800))
        
        if (email && password.length >= 6 && name) {
          set({
            user: { id: Date.now().toString(), email, name, role: 'user' },
            isAuthenticated: true,
            isAdmin: false,
            isLoading: false
          })
          return { success: true }
        } else {
          const error = password.length < 6 ? 'Password must be at least 6 characters' : 'Please fill all fields'
          set({ isLoading: false, error })
          return { success: false, error }
        }
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          isAdmin: false,
          error: null
        })
      },

      clearError: () => set({ error: null })
    }),
    {
      name: 'stix-auth',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        isAdmin: state.isAdmin
      })
    }
  )
)

// Sticker Library Store
export const useStickerStore = create(
  persist(
    (set, get) => ({
      stickers: [],
      categories: ['All', 'Tech', 'Art', 'Memes', 'Minimal', 'Custom'],

      addSticker: (sticker) => {
        const newSticker = {
          id: crypto.randomUUID(),
          name: sticker.name || 'Untitled',
          src: sticker.src,
          thumbnail: sticker.src,
          category: sticker.category || 'Custom',
          createdAt: Date.now()
        }
        set({ stickers: [...get().stickers, newSticker] })
        return newSticker
      },

      removeSticker: (id) => {
        set({ stickers: get().stickers.filter(s => s.id !== id) })
      },

      updateSticker: (id, updates) => {
        set({
          stickers: get().stickers.map(s =>
            s.id === id ? { ...s, ...updates } : s
          )
        })
      }
    }),
    {
      name: 'stix-stickers'
    }
  )
)

// Preview State Store (3D scene state)
export const usePreviewStore = create((set, get) => ({
  // Laptop
  selectedLaptopSize: '14"',
  laptopSizes: {
    '13"': { width: 2.8, height: 1.8, depth: 0.1 },
    '14"': { width: 3.0, height: 1.95, depth: 0.1 },
    '15.6"': { width: 3.4, height: 2.2, depth: 0.12 },
    '16"': { width: 3.6, height: 2.35, depth: 0.12 }
  },

  // Stickers on the laptop
  placedStickers: [],
  activeStickerId: null,

  // Style Mode
  styleMode: STYLE_MODES.MINIMAL,
  
  // Lighting Preset
  lightingPreset: LIGHTING_PRESETS.STUDIO,
  
  // Magnetic Zones
  magneticEnabled: true,
  showMagneticZones: false,

  // Before/After comparison
  showBeforeAfter: false,
  beforeAfterPosition: 50, // percentage

  // Camera
  cameraPosition: [0, 3, 5],
  cameraTarget: [0, 0, 0],

  // Z-index for sticker layering
  stickerZIndex: 0,

  // Actions
  setLaptopSize: (size) => set({ selectedLaptopSize: size }),
  
  setStyleMode: (mode) => set({ styleMode: mode }),
  
  setLightingPreset: (preset) => set({ lightingPreset: preset }),
  
  toggleMagnetic: () => set(state => ({ magneticEnabled: !state.magneticEnabled })),
  
  toggleMagneticZones: () => set(state => ({ showMagneticZones: !state.showMagneticZones })),
  
  toggleBeforeAfter: () => set(state => ({ showBeforeAfter: !state.showBeforeAfter })),
  
  setBeforeAfterPosition: (position) => set({ beforeAfterPosition: position }),

  addPlacedSticker: (sticker) => {
    const state = get()
    const styleConfig = getStyleMode(state.styleMode)
    
    // Apply style mode settings
    let newSticker = {
      id: crypto.randomUUID(),
      stickerId: sticker.id,
      src: sticker.src,
      position: [0, 0.06, 0],
      rotation: [0, 0, 0],
      scale: styleConfig.settings.scaleDefault,
      zIndex: state.stickerZIndex,
      createdAt: Date.now()
    }
    
    // Apply rotation variance from style mode
    newSticker = applyStyleToSticker(newSticker, state.styleMode, state.placedStickers)
    
    set({ 
      placedStickers: [...state.placedStickers, newSticker],
      activeStickerId: newSticker.id,
      stickerZIndex: state.stickerZIndex + 1
    })
    return newSticker
  },

  removePlacedSticker: (id) => {
    set({ 
      placedStickers: get().placedStickers.filter(s => s.id !== id),
      activeStickerId: get().activeStickerId === id ? null : get().activeStickerId
    })
  },

  updatePlacedSticker: (id, updates) => {
    set({
      placedStickers: get().placedStickers.map(s =>
        s.id === id ? { ...s, ...updates } : s
      )
    })
  },

  setActiveSticker: (id) => set({ activeStickerId: id }),

  clearPlacedStickers: () => set({ placedStickers: [], activeStickerId: null, stickerZIndex: 0 }),

  // Bring sticker to front
  bringToFront: (id) => {
    const state = get()
    const newZIndex = state.stickerZIndex + 1
    set({
      placedStickers: state.placedStickers.map(s =>
        s.id === id ? { ...s, zIndex: newZIndex } : s
      ),
      stickerZIndex: newZIndex
    })
  },

  // Send sticker to back
  sendToBack: (id) => {
    const state = get()
    const minZIndex = Math.min(...state.placedStickers.map(s => s.zIndex || 0))
    set({
      placedStickers: state.placedStickers.map(s =>
        s.id === id ? { ...s, zIndex: minZIndex - 1 } : s
      )
    })
  },

  // Get active sticker data
  getActiveSticker: () => {
    const state = get()
    return state.placedStickers.find(s => s.id === state.activeStickerId)
  },
  
  // Get magnetic zones for current laptop
  getMagneticZones: () => {
    const state = get()
    const dimensions = state.laptopSizes[state.selectedLaptopSize]
    return generateMagneticZones(dimensions)
  }
}))

// Saved Previews Store
export const useSavedPreviewsStore = create(
  persist(
    (set, get) => ({
      previews: [],

      savePreview: (name) => {
        const previewState = usePreviewStore.getState()
        const preview = {
          id: crypto.randomUUID(),
          name: name || `Preview ${get().previews.length + 1}`,
          laptopSize: previewState.selectedLaptopSize,
          stickers: previewState.placedStickers.map(s => ({ ...s })),
          styleMode: previewState.styleMode,
          lightingPreset: previewState.lightingPreset,
          thumbnail: null, // Will be populated by export function
          createdAt: Date.now(),
          updatedAt: Date.now()
        }
        set({ previews: [...get().previews, preview] })
        return preview
      },

      loadPreview: (id) => {
        const preview = get().previews.find(p => p.id === id)
        if (preview) {
          usePreviewStore.setState({
            selectedLaptopSize: preview.laptopSize,
            placedStickers: preview.stickers.map(s => ({ ...s })),
            styleMode: preview.styleMode || STYLE_MODES.MINIMAL,
            lightingPreset: preview.lightingPreset || LIGHTING_PRESETS.STUDIO,
            activeStickerId: null
          })
        }
        return preview
      },

      deletePreview: (id) => {
        set({ previews: get().previews.filter(p => p.id !== id) })
      },

      updatePreview: (id, updates) => {
        set({
          previews: get().previews.map(p =>
            p.id === id ? { ...p, ...updates, updatedAt: Date.now() } : p
          )
        })
      }
    }),
    {
      name: 'stix-saved-previews'
    }
  )
)

// UI Store
export const useUIStore = create((set) => ({
  leftPanelOpen: true,
  rightPanelOpen: true,
  isMobile: false,
  activeTab: 'stickers', // 'stickers' | 'laptops' | 'saved'

  toggleLeftPanel: () => set(state => ({ leftPanelOpen: !state.leftPanelOpen })),
  toggleRightPanel: () => set(state => ({ rightPanelOpen: !state.rightPanelOpen })),
  setActiveTab: (tab) => set({ activeTab: tab }),
  setIsMobile: (isMobile) => set({ isMobile }),
  closeAllPanels: () => set({ leftPanelOpen: false, rightPanelOpen: false }),
  openAllPanels: () => set({ leftPanelOpen: true, rightPanelOpen: true })
}))
