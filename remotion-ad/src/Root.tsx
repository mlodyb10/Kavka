import { Composition } from 'remotion'
import { KavkaAd } from './KavkaAd'
import { loadFont as loadGrotesk } from '@remotion/google-fonts/SpaceGrotesk'
import { loadFont as loadCormorant } from '@remotion/google-fonts/CormorantGaramond'

loadGrotesk()
loadCormorant()

export function RemotionRoot() {
  return (
    <Composition
      id="KavkaAd"
      component={KavkaAd}
      durationInFrames={630}
      fps={30}
      width={1080}
      height={1920}
    />
  )
}
