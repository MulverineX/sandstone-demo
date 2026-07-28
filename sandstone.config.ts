import type { DatapackConfig, ResourcePackConfig, SandstoneConfig } from 'sandstone'

export default {
  name: 'sandstone-demo',
  packs: {
    datapack: {
      description: [ 'A ', { text: 'Sandstone', color: 'gold' }, ' datapack.' ],
      packFormat: 107,
    } as DatapackConfig,
    resourcepack: {
      description: [ 'A ', { text: 'Sandstone', color: 'gold' }, ' resource pack.' ],
      packFormat: 88,
    } as ResourcePackConfig
  },
  onConflict: {
    default: 'warn',
  },
  namespace: 'sandstone-demo',
  packUid: 'mXYLd0qq',
  mcmeta: 'latest',
  saveOptions: { clientPath: '/var/home/mulverine/.local/share/PrismLauncher/instances/26.3/minecraft', world: 'sandstone_demo' },
} as SandstoneConfig
