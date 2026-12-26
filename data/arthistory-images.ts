/** 미술사 페이지에 거는 작품과 화가 얼굴. 출처와 사용 조건은 arthistory-credits.json에 있다. */
import type { StaticImageData } from "next/image";
import w0 from "@/public/museum/history/works/caravaggio-supper-at-emmaus.jpg";
import w1 from "@/public/museum/history/works/cezanne-bathers.jpg";
import w2 from "@/public/museum/history/works/daguerre-boulevard.jpg";
import w3 from "@/public/museum/history/works/de-chirico-uncertainty-of-the-poet.jpg";
import w4 from "@/public/museum/history/works/fragonard-swing.jpg";
import w5 from "@/public/museum/history/works/giotto-stigmata.jpg";
import w6 from "@/public/museum/history/works/hals-laughing-cavalier.jpg";
import w7 from "@/public/museum/history/works/hokusai-great-wave.jpg";
import w8 from "@/public/museum/history/works/manet-bar.jpg";
import w9 from "@/public/museum/history/works/manet-luncheon-on-the-grass.jpg";
import w10 from "@/public/museum/history/works/millais-ophelia.jpg";
import w11 from "@/public/museum/history/works/morandi-still-life.jpg";
import w12 from "@/public/museum/history/works/picasso-weeping-woman.jpg";
import w13 from "@/public/museum/history/works/richter-cage.jpg";
import w14 from "@/public/museum/history/works/sargent-carnation-lily-lily-rose.jpg";
import w15 from "@/public/museum/history/works/van-gogh-bandaged-ear.jpg";
import w16 from "@/public/museum/louvre/bosch-ship-of-fools.jpg";
import w17 from "@/public/museum/louvre/boucher-diana-leaving-her-bath.jpg";
import w18 from "@/public/museum/louvre/caravaggio-death-of-the-virgin.jpg";
import w19 from "@/public/museum/louvre/cimabue-the-mocking-of-christ.jpg";
import w20 from "@/public/museum/louvre/david-the-oath-of-the-horatii.jpg";
import w21 from "@/public/museum/louvre/delacroix-liberty-leading-the-people.jpg";
import w22 from "@/public/museum/louvre/durer-portrait-of-the-artist-holding-a-thistle.jpg";
import w23 from "@/public/museum/louvre/gericault-the-raft-of-the-medusa.jpg";
import w24 from "@/public/museum/louvre/ghirlandaio-an-old-man-and-his-grandson.jpg";
import w25 from "@/public/museum/louvre/greek-roman-diana-of-versailles.jpg";
import w26 from "@/public/museum/louvre/ingres-grande-odalisque.jpg";
import w27 from "@/public/museum/louvre/la-tour-magdalene-with-the-smoking-flame.jpg";
import w28 from "@/public/museum/louvre/leonardo-mona-lisa.jpg";
import w29 from "@/public/museum/louvre/michelangelo-dying-slave.jpg";
import w30 from "@/public/museum/louvre/poussin-et-in-arcadia-ego.jpg";
import w31 from "@/public/museum/louvre/raphael-la-belle-jardiniere.jpg";
import w32 from "@/public/museum/louvre/raphael-portrait-of-baldassare-castiglione.jpg";
import w33 from "@/public/museum/louvre/rubens-the-disembarkation-at-marseilles.jpg";
import w34 from "@/public/museum/louvre/titian-pastoral-concert.jpg";
import w35 from "@/public/museum/louvre/van-dyck-charles-i-at-the-hunt.jpg";
import w36 from "@/public/museum/louvre/vermeer-the-lacemaker.jpg";
import w37 from "@/public/museum/louvre/veronese-the-wedding-at-cana.jpg";
import w38 from "@/public/museum/louvre/watteau-the-embarkation-for-cythera.jpg";
import w39 from "@/public/museum/national-gallery/antonello-saint-jerome-in-his-study.jpg";
import w40 from "@/public/museum/national-gallery/artemisia-self-portrait-as-saint-catherine-of-alexandria.jpg";
import w41 from "@/public/museum/national-gallery/bellini-portrait-of-doge-leonardo-loredan.jpg";
import w42 from "@/public/museum/national-gallery/botticelli-venus-and-mars.jpg";
import w43 from "@/public/museum/national-gallery/bruegel-elder-the-adoration-of-the-kings.jpg";
import w44 from "@/public/museum/national-gallery/claude-lorrain-the-embarkation-of-the-queen-of-sheba.jpg";
import w45 from "@/public/museum/national-gallery/constable-the-hay-wain.jpg";
import w46 from "@/public/museum/national-gallery/goya-portrait-of-dona-isabel-de-porcel.jpg";
import w47 from "@/public/museum/national-gallery/holbein-the-ambassadors.jpg";
import w48 from "@/public/museum/national-gallery/medieval-wilton-diptych.jpg";
import w49 from "@/public/museum/national-gallery/michelangelo-manchester-madonna.jpg";
import w50 from "@/public/museum/national-gallery/monet-the-water-lily-pond.jpg";
import w51 from "@/public/museum/national-gallery/piero-della-francesca-the-baptism-of-christ.jpg";
import w52 from "@/public/museum/national-gallery/rembrandt-self-portrait-at-the-age-of-34.jpg";
import w53 from "@/public/museum/national-gallery/rembrandt-self-portrait-at-the-age-of-63.jpg";
import w54 from "@/public/museum/national-gallery/rubens-a-view-of-het-steen-in-the-early-morning.jpg";
import w55 from "@/public/museum/national-gallery/seurat-bathers-at-asnieres.jpg";
import w56 from "@/public/museum/national-gallery/tintoretto-the-origin-of-the-milky-way.jpg";
import w57 from "@/public/museum/national-gallery/titian-bacchus-and-ariadne.jpg";
import w58 from "@/public/museum/national-gallery/turner-dido-building-carthage.jpg";
import w59 from "@/public/museum/national-gallery/turner-rain-steam-and-speed-the-great-western-railway.jpg";
import w60 from "@/public/museum/national-gallery/turner-the-fighting-temeraire.jpg";
import w61 from "@/public/museum/national-gallery/van-eyck-arnolfini-portrait.jpg";
import w62 from "@/public/museum/national-gallery/van-gogh-sunflowers.jpg";
import w63 from "@/public/museum/national-gallery/velazquez-philip-iv-in-brown-and-silver.jpg";
import w64 from "@/public/museum/national-gallery/velazquez-rokeby-venus.jpg";
import w65 from "@/public/museum/national-gallery/verrocchio-tobias-and-the-angel.jpg";
import w66 from "@/public/museum/national-gallery/weyden-the-magdalen-reading.jpg";
import w67 from "@/public/museum/orsay/cezanne-apples-and-oranges.jpg";
import w68 from "@/public/museum/orsay/cezanne-la-montagne-saint-victoire.jpg";
import w69 from "@/public/museum/orsay/courbet-a-burial-at-ornans.jpg";
import w70 from "@/public/museum/orsay/degas-the-ballet-class.jpg";
import w71 from "@/public/museum/orsay/degas-the-bellelli-family.jpg";
import w72 from "@/public/museum/orsay/gauguin-tahitian-women-on-the-beach.jpg";
import w73 from "@/public/museum/orsay/manet-berthe-morisot-with-a-bouquet-of-violets.jpg";
import w74 from "@/public/museum/orsay/manet-the-balcony.jpg";
import w75 from "@/public/museum/orsay/manet-the-fifer.jpg";
import w76 from "@/public/museum/orsay/millet-the-angelus.jpg";
import w77 from "@/public/museum/orsay/millet-the-gleaners.jpg";
import w78 from "@/public/museum/orsay/monet-haystacks-end-of-summer.jpg";
import w79 from "@/public/museum/orsay/monet-la-gare-saint-lazare.jpg";
import w80 from "@/public/museum/orsay/monet-london-the-houses-of-parliament-sunlight-opening-in-fog.jpg";
import w81 from "@/public/museum/orsay/monet-luncheon-on-the-grass.jpg";
import w82 from "@/public/museum/orsay/morisot-the-cradle.jpg";
import w83 from "@/public/museum/orsay/renoir-bal-du-moulin-de-la-galette.jpg";
import w84 from "@/public/museum/orsay/rodin-the-gates-of-hell.jpg";
import w85 from "@/public/museum/orsay/toulouse-lautrec-la-toilette.jpg";
import w86 from "@/public/museum/orsay/van-gogh-self-portrait.jpg";
import w87 from "@/public/museum/orsay/van-gogh-starry-night-over-the-rhone.jpg";
import w88 from "@/public/museum/tate-modern/bacon-study-for-a-portrait-of-van-gogh-iv.jpg";
import w89 from "@/public/museum/tate-modern/braque-mandora.jpg";
import w90 from "@/public/museum/tate-modern/dali-metamorphosis-of-narcissus.jpg";
import w91 from "@/public/museum/tate-modern/derain-henri-matisse.jpg";
import w92 from "@/public/museum/tate-modern/derain-the-pool-of-london.jpg";
import w93 from "@/public/museum/tate-modern/ernst-celebes.jpg";
import w94 from "@/public/museum/tate-modern/kandinsky-cossacks.jpg";
import w95 from "@/public/museum/tate-modern/magritte-the-reckless-sleeper.jpg";
import w96 from "@/public/museum/tate-modern/matisse-andre-derain.jpg";
import w97 from "@/public/museum/tate-modern/miro-women-and-bird-in-the-moonlight.jpg";
import w98 from "@/public/museum/tate-modern/modigliani-the-little-peasant.jpg";
import w99 from "@/public/museum/tate-modern/mondrian-composition-with-red-yellow-and-blue.jpg";
import w100 from "@/public/museum/tate-modern/mondrian-the-tree-a.jpg";
import w101 from "@/public/museum/tate-modern/munch-the-sick-child.jpg";
import w102 from "@/public/museum/tate-modern/picasso-the-three-dancers.jpg";
import w103 from "@/public/museum/tate-modern/pollock-naked-man-with-knife.jpg";
import w104 from "@/public/museum/tate-modern/van-gogh-farms-near-auvers.jpg";
import w105 from "@/public/museum/tate-modern/warhol-marilyn-diptych.jpg";
import w106 from "@/public/photos/londonparis-tour/courtauld-gallery-cezanne.jpg";
import w107 from "@/public/photos/londonparis-tour/courtauld-gallery-gauguin.jpg";
import w108 from "@/public/photos/londonparis-tour/orangerie-monet-water-lilies-wall.jpg";
import w109 from "@/public/photos/londonparis-tour/paris-modern-art-museum-matisse.jpg";
import w110 from "@/public/photos/londonparis-tour/tate-britain-bacon.jpg";
import w111 from "@/public/photos/londonparis-tour/tate-britain-hirst.jpg";
import w112 from "@/public/photos/londonparis-tour/tate-britain-hockney.jpg";
import w113 from "@/public/photos/londonparis-tour/tate-modern-duchamp.jpg";
import w114 from "@/public/photos/londonparis-tour/tate-modern-giacometti.jpg";
import w115 from "@/public/photos/londonparis-tour/tate-modern-lee-ufan.jpg";
import w116 from "@/public/photos/londonparis-tour/tate-modern-lichtenstein.jpg";
import w117 from "@/public/photos/londonparis-tour/tate-modern-matisse.jpg";
import w118 from "@/public/photos/londonparis-tour/tate-modern-pollock.jpg";
import w119 from "@/public/photos/londonparis-tour/tate-modern-rothko.jpg";
import cimabue from "@/public/museum/history/faces/cimabue.jpg";
import giotto from "@/public/museum/history/faces/giotto.jpg";
import verrocchio from "@/public/museum/history/faces/verrocchio.jpg";
import ghirlandaio from "@/public/museum/history/faces/ghirlandaio.jpg";
import piero from "@/public/museum/history/faces/piero.jpg";
import botticelli from "@/public/museum/history/faces/botticelli.jpg";
import leonardo from "@/public/museum/history/faces/leonardo.jpg";
import michelangelo from "@/public/museum/history/faces/michelangelo.jpg";
import raphael from "@/public/museum/history/faces/raphael.jpg";
import vaneyck from "@/public/museum/history/faces/vaneyck.jpg";
import bosch from "@/public/museum/history/faces/bosch.jpg";
import durer from "@/public/museum/history/faces/durer.jpg";
import holbein from "@/public/museum/history/faces/holbein.jpg";
import bruegel from "@/public/museum/history/faces/bruegel.jpg";
import weyden from "@/public/museum/history/faces/weyden.jpg";
import titian from "@/public/museum/history/faces/titian.jpg";
import antonello from "@/public/museum/history/faces/antonello.jpg";
import bellini from "@/public/museum/history/faces/bellini.jpg";
import veronese from "@/public/museum/history/faces/veronese.jpg";
import tintoretto from "@/public/museum/history/faces/tintoretto.jpg";
import caravaggio from "@/public/museum/history/faces/caravaggio.jpg";
import rubens from "@/public/museum/history/faces/rubens.jpg";
import velazquez from "@/public/museum/history/faces/velazquez.jpg";
import artemisia from "@/public/museum/history/faces/artemisia.jpg";
import vandyck from "@/public/museum/history/faces/vandyck.jpg";
import rembrandt from "@/public/museum/history/faces/rembrandt.jpg";
import vermeer from "@/public/museum/history/faces/vermeer.jpg";
import hals from "@/public/museum/history/faces/hals.jpg";
import poussin from "@/public/museum/history/faces/poussin.jpg";
import claude from "@/public/museum/history/faces/claude.jpg";
import watteau from "@/public/museum/history/faces/watteau.jpg";
import fragonard from "@/public/museum/history/faces/fragonard.jpg";
import boucher from "@/public/museum/history/faces/boucher.jpg";
import david from "@/public/museum/history/faces/david.jpg";
import ingres from "@/public/museum/history/faces/ingres.jpg";
import goya from "@/public/museum/history/faces/goya.jpg";
import gericault from "@/public/museum/history/faces/gericault.jpg";
import delacroix from "@/public/museum/history/faces/delacroix.jpg";
import constable from "@/public/museum/history/faces/constable.jpg";
import turner from "@/public/museum/history/faces/turner.jpg";
import courbet from "@/public/museum/history/faces/courbet.jpg";
import millet from "@/public/museum/history/faces/millet.jpg";
import millais from "@/public/museum/history/faces/millais.jpg";
import manet from "@/public/museum/history/faces/manet.jpg";
import monet from "@/public/museum/history/faces/monet.jpg";
import renoir from "@/public/museum/history/faces/renoir.jpg";
import degas from "@/public/museum/history/faces/degas.jpg";
import rodin from "@/public/museum/history/faces/rodin.jpg";
import morisot from "@/public/museum/history/faces/morisot.jpg";
import sargent from "@/public/museum/history/faces/sargent.jpg";
import seurat from "@/public/museum/history/faces/seurat.jpg";
import gauguin from "@/public/museum/history/faces/gauguin.jpg";
import lautrec from "@/public/museum/history/faces/lautrec.jpg";
import munch from "@/public/museum/history/faces/munch.jpg";
import vangogh from "@/public/museum/history/faces/vangogh.jpg";
import cezanne from "@/public/museum/history/faces/cezanne.jpg";
import matisse from "@/public/museum/history/faces/matisse.jpg";
import derain from "@/public/museum/history/faces/derain.jpg";
import picasso from "@/public/museum/history/faces/picasso.jpg";
import kandinsky from "@/public/museum/history/faces/kandinsky.jpg";
import braque from "@/public/museum/history/faces/braque.jpg";
import mondrian from "@/public/museum/history/faces/mondrian.jpg";
import modigliani from "@/public/museum/history/faces/modigliani.jpg";
import duchamp from "@/public/museum/history/faces/duchamp.jpg";
import chirico from "@/public/museum/history/faces/chirico.jpg";
import dali from "@/public/museum/history/faces/dali.jpg";
import magritte from "@/public/museum/history/faces/magritte.jpg";
import ernst from "@/public/museum/history/faces/ernst.jpg";
import miro from "@/public/museum/history/faces/miro.jpg";
import bacon from "@/public/museum/history/faces/bacon.jpg";
import rothko from "@/public/museum/history/faces/rothko.jpg";
import pollock from "@/public/museum/history/faces/pollock.jpg";
import giacometti from "@/public/museum/history/faces/giacometti.jpg";
import morandi from "@/public/museum/history/faces/morandi.jpg";
import warhol from "@/public/museum/history/faces/warhol.jpg";
import lichtenstein from "@/public/museum/history/faces/lichtenstein.jpg";
import richter from "@/public/museum/history/faces/richter.jpg";
import hirst from "@/public/museum/history/faces/hirst.jpg";
import leeufan from "@/public/museum/history/faces/leeufan.jpg";
import hockney from "@/public/museum/history/faces/hockney.jpg";

export const images = {
  "history/caravaggio-supper-at-emmaus": w0,
  "history/cezanne-bathers": w1,
  "history/daguerre-boulevard": w2,
  "history/de-chirico-uncertainty-of-the-poet": w3,
  "history/fragonard-swing": w4,
  "history/giotto-stigmata": w5,
  "history/hals-laughing-cavalier": w6,
  "history/hokusai-great-wave": w7,
  "history/manet-bar": w8,
  "history/manet-luncheon-on-the-grass": w9,
  "history/millais-ophelia": w10,
  "history/morandi-still-life": w11,
  "history/picasso-weeping-woman": w12,
  "history/richter-cage": w13,
  "history/sargent-carnation-lily-lily-rose": w14,
  "history/van-gogh-bandaged-ear": w15,
  "louvre/bosch-ship-of-fools": w16,
  "louvre/boucher-diana-leaving-her-bath": w17,
  "louvre/caravaggio-death-of-the-virgin": w18,
  "louvre/cimabue-the-mocking-of-christ": w19,
  "louvre/david-the-oath-of-the-horatii": w20,
  "louvre/delacroix-liberty-leading-the-people": w21,
  "louvre/durer-portrait-of-the-artist-holding-a-thistle": w22,
  "louvre/gericault-the-raft-of-the-medusa": w23,
  "louvre/ghirlandaio-an-old-man-and-his-grandson": w24,
  "louvre/greek-roman-diana-of-versailles": w25,
  "louvre/ingres-grande-odalisque": w26,
  "louvre/la-tour-magdalene-with-the-smoking-flame": w27,
  "louvre/leonardo-mona-lisa": w28,
  "louvre/michelangelo-dying-slave": w29,
  "louvre/poussin-et-in-arcadia-ego": w30,
  "louvre/raphael-la-belle-jardiniere": w31,
  "louvre/raphael-portrait-of-baldassare-castiglione": w32,
  "louvre/rubens-the-disembarkation-at-marseilles": w33,
  "louvre/titian-pastoral-concert": w34,
  "louvre/van-dyck-charles-i-at-the-hunt": w35,
  "louvre/vermeer-the-lacemaker": w36,
  "louvre/veronese-the-wedding-at-cana": w37,
  "louvre/watteau-the-embarkation-for-cythera": w38,
  "national-gallery/antonello-saint-jerome-in-his-study": w39,
  "national-gallery/artemisia-self-portrait-as-saint-catherine-of-alexandria": w40,
  "national-gallery/bellini-portrait-of-doge-leonardo-loredan": w41,
  "national-gallery/botticelli-venus-and-mars": w42,
  "national-gallery/bruegel-elder-the-adoration-of-the-kings": w43,
  "national-gallery/claude-lorrain-the-embarkation-of-the-queen-of-sheba": w44,
  "national-gallery/constable-the-hay-wain": w45,
  "national-gallery/goya-portrait-of-dona-isabel-de-porcel": w46,
  "national-gallery/holbein-the-ambassadors": w47,
  "national-gallery/medieval-wilton-diptych": w48,
  "national-gallery/michelangelo-manchester-madonna": w49,
  "national-gallery/monet-the-water-lily-pond": w50,
  "national-gallery/piero-della-francesca-the-baptism-of-christ": w51,
  "national-gallery/rembrandt-self-portrait-at-the-age-of-34": w52,
  "national-gallery/rembrandt-self-portrait-at-the-age-of-63": w53,
  "national-gallery/rubens-a-view-of-het-steen-in-the-early-morning": w54,
  "national-gallery/seurat-bathers-at-asnieres": w55,
  "national-gallery/tintoretto-the-origin-of-the-milky-way": w56,
  "national-gallery/titian-bacchus-and-ariadne": w57,
  "national-gallery/turner-dido-building-carthage": w58,
  "national-gallery/turner-rain-steam-and-speed-the-great-western-railway": w59,
  "national-gallery/turner-the-fighting-temeraire": w60,
  "national-gallery/van-eyck-arnolfini-portrait": w61,
  "national-gallery/van-gogh-sunflowers": w62,
  "national-gallery/velazquez-philip-iv-in-brown-and-silver": w63,
  "national-gallery/velazquez-rokeby-venus": w64,
  "national-gallery/verrocchio-tobias-and-the-angel": w65,
  "national-gallery/weyden-the-magdalen-reading": w66,
  "orsay/cezanne-apples-and-oranges": w67,
  "orsay/cezanne-la-montagne-saint-victoire": w68,
  "orsay/courbet-a-burial-at-ornans": w69,
  "orsay/degas-the-ballet-class": w70,
  "orsay/degas-the-bellelli-family": w71,
  "orsay/gauguin-tahitian-women-on-the-beach": w72,
  "orsay/manet-berthe-morisot-with-a-bouquet-of-violets": w73,
  "orsay/manet-the-balcony": w74,
  "orsay/manet-the-fifer": w75,
  "orsay/millet-the-angelus": w76,
  "orsay/millet-the-gleaners": w77,
  "orsay/monet-haystacks-end-of-summer": w78,
  "orsay/monet-la-gare-saint-lazare": w79,
  "orsay/monet-london-the-houses-of-parliament-sunlight-opening-in-fog": w80,
  "orsay/monet-luncheon-on-the-grass": w81,
  "orsay/morisot-the-cradle": w82,
  "orsay/renoir-bal-du-moulin-de-la-galette": w83,
  "orsay/rodin-the-gates-of-hell": w84,
  "orsay/toulouse-lautrec-la-toilette": w85,
  "orsay/van-gogh-self-portrait": w86,
  "orsay/van-gogh-starry-night-over-the-rhone": w87,
  "tate-modern/bacon-study-for-a-portrait-of-van-gogh-iv": w88,
  "tate-modern/braque-mandora": w89,
  "tate-modern/dali-metamorphosis-of-narcissus": w90,
  "tate-modern/derain-henri-matisse": w91,
  "tate-modern/derain-the-pool-of-london": w92,
  "tate-modern/ernst-celebes": w93,
  "tate-modern/kandinsky-cossacks": w94,
  "tate-modern/magritte-the-reckless-sleeper": w95,
  "tate-modern/matisse-andre-derain": w96,
  "tate-modern/miro-women-and-bird-in-the-moonlight": w97,
  "tate-modern/modigliani-the-little-peasant": w98,
  "tate-modern/mondrian-composition-with-red-yellow-and-blue": w99,
  "tate-modern/mondrian-the-tree-a": w100,
  "tate-modern/munch-the-sick-child": w101,
  "tate-modern/picasso-the-three-dancers": w102,
  "tate-modern/pollock-naked-man-with-knife": w103,
  "tate-modern/van-gogh-farms-near-auvers": w104,
  "tate-modern/warhol-marilyn-diptych": w105,
  "tour/courtauld-gallery-cezanne": w106,
  "tour/courtauld-gallery-gauguin": w107,
  "tour/orangerie-monet-water-lilies-wall": w108,
  "tour/paris-modern-art-museum-matisse": w109,
  "tour/tate-britain-bacon": w110,
  "tour/tate-britain-hirst": w111,
  "tour/tate-britain-hockney": w112,
  "tour/tate-modern-duchamp": w113,
  "tour/tate-modern-giacometti": w114,
  "tour/tate-modern-lee-ufan": w115,
  "tour/tate-modern-lichtenstein": w116,
  "tour/tate-modern-matisse": w117,
  "tour/tate-modern-pollock": w118,
  "tour/tate-modern-rothko": w119,
} satisfies Record<string, StaticImageData>;
export type ImageKey = keyof typeof images;

export const faces: Record<string, StaticImageData> = {
  cimabue,
  giotto,
  verrocchio,
  ghirlandaio,
  piero,
  botticelli,
  leonardo,
  michelangelo,
  raphael,
  vaneyck,
  bosch,
  durer,
  holbein,
  bruegel,
  weyden,
  titian,
  antonello,
  bellini,
  veronese,
  tintoretto,
  caravaggio,
  rubens,
  velazquez,
  artemisia,
  vandyck,
  rembrandt,
  vermeer,
  hals,
  poussin,
  claude,
  watteau,
  fragonard,
  boucher,
  david,
  ingres,
  goya,
  gericault,
  delacroix,
  constable,
  turner,
  courbet,
  millet,
  millais,
  manet,
  monet,
  renoir,
  degas,
  rodin,
  morisot,
  sargent,
  seurat,
  gauguin,
  lautrec,
  munch,
  vangogh,
  cezanne,
  matisse,
  derain,
  picasso,
  kandinsky,
  braque,
  mondrian,
  modigliani,
  duchamp,
  chirico,
  dali,
  magritte,
  ernst,
  miro,
  bacon,
  rothko,
  pollock,
  giacometti,
  morandi,
  warhol,
  lichtenstein,
  richter,
  hirst,
  leeufan,
  hockney,
};
