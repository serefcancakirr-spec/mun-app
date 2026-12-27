import { topicHref } from '../data/depth'
import { questionsFor } from '../data/roles'
import { cardFilled } from '../data/characters'
import { specialDrills, specialOf, type Special } from '../data/special'
import { lessons, lessonsFor, trackOf } from '../data/lessons'
import { drillsFor } from '../data/drills'
import { daysUntil, words } from './logic'
import type { Conference, Data } from './types'

export interface Item { /** Planda adımı tanıtan sabit ad */ key: string; title: string; why: string; href: string; done: boolean }
export interface Step { id: string; title: string; learn: string; why: string; items: Item[] }

/** Öğrenme yolu. İşaretler öğrencinin uygulamada yaptıklarından gelir. */
export function learningPath(d: Data, c?: Conference): Step[] {
  const track = trackOf(d.track, c?.ruleset), all = lessonsFor(track)
  const lesson = (id: string, why: string): Item => ({ key: 'ders-' + id, title: `“${lessons.find(l => l.id === id)!.title}” dersini oku`, why, href: `#ogren/${id}`, done: d.learned.includes(id) })
  const questions = questionsFor(c?.committee), sp = specialOf(c?.committee)
  const covered = new Set(c?.notes.map(n => n.q)).size, tried = drillsFor(track).filter(x => x.set === 'durum' && d.drills?.[x.id] !== undefined).length
  if (c && sp) return rolePath(d, c, sp, lesson, covered)
  return [
    { id: 'tani', title: 'MUN’u tanı', learn: 'MUN’da ne yapıldığını ve komitenin neye karar verebildiğini öğrenirsin.', why: 'Kuralları ve belgeleri anlamak, oyunun ne olduğunu bilince kolaylaşır.', items: [
      lesson('nedir', 'Her şeyin başı bu. MUN’un ne olduğunu ve komitede ne yapacağını öğrenirsin.'),
      lesson('komite', 'Komitenin yetkisini bilirsen önerilerin gerçekçi olur.')] },
    { id: 'konu', title: 'Konunu anla', learn: 'Sorunu, temel kelimeleri ve ülkelerin neyi tartıştığını öğrenirsin.', why: 'Konuyu bilmeden aranan kaynak zor bulunur, zor anlaşılır.', items: [
      { key: 'konu', title: c?.topic ? `“${c.topic}” rehberini oku` : 'Bir konu rehberi oku', why: 'Türkçe özetle başlarsan İngilizce kaynakları çok daha rahat okursun.', href: topicHref(c?.topic), done: c?.topic ? !!d.read?.includes(c.topic) : !!d.read?.length }] },
    { id: 'ulke', title: c ? 'Ülkeni araştır' : 'Ülken ya da karakterin', learn: 'Doğru kaynağı bulmayı ve kimi temsil ediyorsan onun ne düşündüğünü çıkarmayı öğrenirsin.', why: 'Konuşman da yazın da ülkenin gerçek tutumuna dayanır.', items: [
      lesson('arastirma', 'Nasıl arayacağını bilirsen saatlerce boşuna aramazsın.'),
      { key: 'not', title: covered ? `Araştırma sorularına devam et (${covered}/${questions.length})` : 'İlk araştırma notunu al', why: 'Aramalar ülken ve konunla hazır gelir. Her soru için tek not yeter.', href: '#arastir', done: covered >= questions.length }] },
    { id: 'yaz', title: 'Yaz', learn: 'Position paper, konuşma ve karar metni yazmayı öğrenirsin.', why: 'Yazınca fikirlerin netleşir, kürsüde ne diyeceğini bilirsin.', items: [
      lesson('paper', 'Üç paragraflık iskeleti öğrenince boş sayfa korkutmaz.'),
      { key: 'paper', title: 'Position paper’ını yaz', why: 'Notların yanında durur, onları cümleye çevirirsin.', href: '#yaz', done: words((c?.paper ?? []).slice(0, 3).join(' ')) >= 150 },
      lesson('konusma', 'Bir dakikalık konuşmanın dört adımını öğrenirsin.'),
      { key: 'konusma', title: 'Açılış konuşmanı yaz', why: 'İlk konuşman hazırsa oturuma rahat girersin.', href: '#yaz', done: !!c?.speech.trim() },
      lesson('karar', 'Komitenin ortak metni böyle yazılır.')] },
    { id: 'oturum', title: 'Oturuma hazırlan', learn: 'Ne zaman ne söyleyeceğini öğrenir ve pratik yaparsın.', why: 'Kalıpları önceden duymuş olursan söz almak kolaylaşır.', items: [
      lesson('oylama', 'Nasıl destek toplanır, bir karar nasıl geçer, öğrenirsin.'),
      ...all.filter(l => l.ruleset).map(l => lesson(l.id, l.goal)),
      { key: 'durum', title: 'Beş oturum durumu üzerinde pratik yap', why: 'Oturumda karşına çıkacak anları önceden görürsün.', href: '#alistirma/durum', done: tried >= 5 }] },
  ]
}

const names: Record<Special, { lesson: string; doc: string; docWhy: string; write?: string }> = {
  kriz: { lesson: 'kriz', doc: 'İlk directive’ini yaz', docWhy: 'Soruları cevaplarsın, metin kendiliğinden kurulur.', write: 'directive' },
  senato: { lesson: 'senato', doc: 'Yasa tasarını yaz', docWhy: 'Giriş cümlesi ve bölüm numaraları hazır gelir.', write: 'tasari' },
  roma: { lesson: 'roma', doc: 'Senatoya sunacağın öneriyi yaz', docWhy: 'Hazır bir önerin olursa söz sırası gelince beklemezsin.' },
  temsil: { lesson: 'temsil', doc: 'Yasa tasarını yaz', docWhy: 'Giriş cümlesi ve bölüm numaraları hazır gelir.', write: 'tasari' },
  mahkeme: { lesson: 'mahkeme', doc: 'Memorial’ını ya da görüşünü yaz', docWhy: 'Soruları cevaplarsın, metin kendiliğinden kurulur.', write: 'dilekce' },
}
/** Senato ve kriz komitelerinin yolu. Ülke yerine bir kişiye hazırlanılır. */
function rolePath(d: Data, c: Conference, sp: Special, lesson: (id: string, why: string) => Item, covered: number): Step[] {
  const n = names[sp], count = questionsFor(c.committee).length, tried = specialDrills.filter(x => d.drills?.[x.id] !== undefined).length
  const wrote = sp === 'kriz' ? !!c.orders?.some(o => o.what.trim()) : sp === 'mahkeme' ? !!c.brief?.issues.some(x => x.q.trim() || x.rule.trim()) : !!c.bill?.sections.some(s => s.text.trim())
  return [
    { id: 'tani', title: 'Komiteni tanı', learn: 'Bu komitenin diğerlerinden nasıl ayrıldığını öğrenirsin.', why: 'Ülke yerine bir kişiyi canlandırırsın, yazılan metin de farklıdır.', items: [
      lesson('nedir', 'Her şeyin başı bu. MUN’un ne olduğunu ve komitede ne yapacağını öğrenirsin.'), lesson(n.lesson, 'Oturumun nasıl ilerlediğini önceden bilirsen ilk saatte kaybolmazsın.')] },
    { id: 'konu', title: 'Olayı anla', learn: 'Ne olduğunu ve komitenin nerede başladığını öğrenirsin.', why: 'Başlangıç noktasını bilmeyen delege yanlış bilgiyle konuşur.', items: [
      { key: 'konu', title: 'Konunun özetini çıkar', why: 'Hazır aramalarla iki cümlelik bir not al. Bütün planın buna dayanacak.', href: '#arastir', done: c.notes.some(x => x.q === 0) }] },
    { id: 'ulke', title: 'Karakterin', learn: 'Kim olduğunu, ne istediğini ve neye gücün yettiğini bulursun.', why: 'Karakterini tanırsan ne diyeceğin kendiliğinden gelir.', items: [
      { key: 'karakter', title: 'Karakter kartını doldur', why: 'Ne istediğini, neye gücün yettiğini ve kime güveneceğini tek yerde topla.', href: '#karakter', done: cardFilled(c.role) >= 3 },
      { key: 'not', title: covered ? `Araştırma sorularına devam et (${covered}/${count})` : 'İlk araştırma notunu al', why: 'Aramalar karakterinle ve konunla hazır gelir. Her soru için tek not yeter.', href: '#arastir', done: covered >= count }] },
    { id: 'yaz', title: 'Yaz', learn: 'Komitenin kullandığı metni ve ilk konuşmanı yazarsın.', why: 'Hazır bir metinle giren delege ilk hamleyi yapar.', items: [
      ...(n.write ? [lesson(n.write, 'Bu komitede en çok yazacağın metin bu.')] : []), { key: 'belge', title: n.doc, why: n.docWhy, href: '#yaz', done: wrote },
      ...(c.deadline ? [{ key: 'paper', title: 'Position paper’ını yaz', why: 'Son gününü girdiğin için ekledik. Ülke yerine karakterinin görüşünü yaz.', href: '#yaz', done: words(c.paper.slice(0, 3).join(' ')) >= 150 }] : []),
      { key: 'konusma', title: 'Açılış konuşmanı yaz', why: 'İlk konuşman hazırsa oturuma rahat girersin.', href: '#yaz', done: !!c.speech.trim() }] },
    { id: 'oturum', title: 'Oturuma hazırlan', learn: 'Karşına çıkacak anları önceden denersin.', why: 'Haberler ve oylamalar hızlı gelir, düşünmek için az vakit olur.', items: [
      { key: 'ozel', title: 'Beş özel komite durumu dene', why: 'Yetkini, metinleri ve gereken oyu pekiştirirsin.', href: '#alistirma/ozel', done: tried >= 5 },
      ...(sp !== 'kriz' && sp !== 'roma' ? [] : [{ key: 'kriz', title: 'Bir kriz oyununu bitir', why: 'Haberin nasıl geldiğini ve kararının nelere yol açtığını yaşarsın.', href: '#oyun/kriz', done: Object.values(d.crises ?? {}).some(x => x?.length) }])] },
  ]
}

/** Daha önce MUN’a katılmış öğrencinin atlayabileceği dersler */
export const basics = ['ders-nedir', 'ders-komite']

/** Konferans tarihi yokken ilk sayfadaki tek öneri. Yaklaşan position paper günü yoldaki sıranın önüne geçer. */
export function today(d: Data, c?: Conference, now = new Date()): Item | null {
  const path = learningPath(d, c), items = path.flatMap(s => s.items).filter(i => d.intro?.level !== 'some' || !basics.includes(i.key)), left = c ? daysUntil(c.deadline, now) : null
  const paper = items.find(i => i.key === 'paper')
  if (left !== null && left >= 0 && left <= 7 && paper && !paper.done && !c!.done.includes('paper')) return { ...paper, why: left === 0 ? 'Position paper’ın son günü bugün. Önce onu bitir.' : `Position paper’ın son gününe ${left} gün kaldı. Önce onu bitir.` }
  return items.find(i => !i.done) ?? null
}
