import { useEffect } from 'react'
import { buttons, tasks, type Task } from '../data/howto'
import { isNative } from '../lib/native'
import { hashPart } from '../lib/logic'
import { Bag, Says } from '../art'
import { openTour } from './Tour'

/** Bir işin sıralı sayfaları. Aramada da en üstte bu çıkar. */
export const Steps = ({ task }: { task: Task }) => <ol className="howto-steps">{task.steps.map(([href, name, what]) => <li key={href}><a href={href}><b>{name}</b><span>{what}</span></a></li>)}</ol>

export function HowTo() {
  const id = hashPart()
  useEffect(() => { if (id) document.getElementById('is-' + id)?.scrollIntoView() }, [id])
  return <><h1>Nasıl kullanılır?</h1><p className="lead">Üç adımda başla, sonra ne yapmak istiyorsan ona dokun.</p>
    <Says><p>Her şeyi okuman gerekmiyor. <b>Bugün</b> sayfası sırayı senin için tutar.</p></Says>
    <p><button onClick={openTour}>Kısa tanıtımı aç</button></p>
    <section className="home"><h2>Üç adımda başla</h2><ol className="howto-steps">
      <li><a href="#baslangic"><b>Konferans tarihini, ülkeni ve konunu gir</b><span>Danışmanın bağlantı gönderdiyse onu aç, tarih hazır gelir.</span></a></li>
      <li><a href="#panel"><b>Her gün Bugün sayfasını aç</b><span>O günün birkaç adımını yap ve işaretle. Yetişmeyen ertesi güne geçer.</span></a></li>
      <li><a href="#salon"><b>Konferansta Oturum modunu aç</b><span>Ne istediğine dokun, söyleyeceğin cümle çıksın.</span></a></li></ol></section>
    <section className="home"><h2>Ne yapmak istiyorsun?</h2><p>Dokun, hangi sayfaya hangi sırayla gireceğini gör.</p>
      <div className="faq">{tasks.map(x => <details key={x.id} id={'is-' + x.id} open={x.id === id}><summary>{x.title}</summary><Steps task={x} /></details>)}</div></section>
    <section className="home"><h2>Menüdeki bölümler</h2><p>Telefonda en altta, bilgisayarda solda durur.</p>
      <dl className="list">{buttons.map(([href, name, what]) => <div key={href}><dt><a href={href}>{name}</a></dt><dd>{what}</dd></div>)}</dl></section>
    <section className="home"><h2>Bilmen iyi olur</h2><dl className="list">
      <div><dt>Aradığını bulamıyorsan</dt><dd>Üstteki büyütece dokun ve yaz: “resolution”, “veto”, “geç kaldım”. Türkçe de İngilizce de olur.</dd></div>
      <div><dt>Bir önceki sayfa</dt><dd>Sol üstteki Geri düğmesi seni kaldığın yere götürür.</dd></div>
      <div><dt>Dil</dt><dd>Sağ üstteki TR ve EN bütün sayfaları değiştirir.</dd></div>
      <div><dt>Yazdıkların</dt><dd>{isNative() ? 'Yalnızca bu telefonda durur. Telefon değiştirmeden önce' : 'Yalnızca bu tarayıcıda durur. Hep aynı tarayıcıdan gir. Telefon değiştirmeden önce'} <a href="#daha">yedek al</a>.</dd></div>
      <div><dt>İnternet yoksa</dt><dd>{isNative() ? 'Sayfalar yine açılır. Yalnızca dış bağlantılar internet ister.' : 'Siteyi bir kez internetle açtıysan sayfalar yine açılır. Yalnızca dış bağlantılar internet ister.'}</dd></div>
      {!isNative() && <div><dt>Ana ekrana ekle</dt><dd>iPhone’da Safari’de Paylaş düğmesine, sonra “Ana Ekrana Ekle”ye dokun. Android’de Chrome’un üç noktalı menüsünde “Ana ekrana ekle”yi seç. Orada başta kayıtların görünmezse yedekle taşıyabilirsin.</dd></div>}
    </dl></section>
    <div className="pals" aria-hidden="true"><Bag look={4} /><Bag /><Bag look={-4} /></div>
    <p>Takıldığın bir yer mi var? <a href="#geribildir">Bize yaz</a>.</p></>
}
