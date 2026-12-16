import { Download } from '../sections/Download'
import { Hero } from '../sections/Hero'
import { How } from '../sections/How'
import { Inside } from '../sections/Inside'
import { Protects } from '../sections/Protects'
import { Questions } from '../sections/Questions'
import { Queue } from '../sections/Queue'
import { Rules } from '../sections/Rules'
import { Scale } from '../sections/Scale'
import { Stations } from '../sections/Stations'
import { Story } from '../sections/Story'
import { Why } from '../sections/Why'

export default function Home() {
  return (
    <>
      <Hero />
      <Scale />
      <Inside />
      <Why />
      <Protects />
      <How />
      <Queue />
      <Rules />
      <Stations />
      <Story />
      <Download />
      <Questions />
    </>
  )
}
