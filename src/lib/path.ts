import { topicHref } from '../data/depth'
import { lessonsFor, trackOf } from '../data/lessons'
import { drillsFor } from '../data/drills'
import { questions } from '../data/questions'
import { daysUntil, words } from './logic'
import type { Conference, Data } from './types'

export interface Item { /** Planda adımı tanıtan sabit ad */ key: string; title: string; why: string; href: string; done: boolean }
export interface Step { id: string; title: string; learn: string; why: string; items: Item[] }

/** Öğrenme yolu. İşaretler öğrencinin uygulamada yaptıklarından gelir. */
export function learningPath(d: Data, c?: Conference): Step[] {
  const track = trackOf(d.track, c?.ruleset), all = lessonsFor(track)
  const lesson = (id: string, why: string): Item => ({ key: 'ders-' + id, title: `“${all.find(l => l.id === id)!.title}” dersini oku`, why, href: `#ogren/${id}`, done: d.learned.includes(id) })
  const covered = new Set(c?.notes.map(n => n.q)).size, tried = drillsFor(track).filter(x => x.set === 'durum' && d.drills?.[x.id] !== undefined).length
  return [
    { id: 'tani', title: 'MUN’u tanı', learn: 'MUN’da ne yapıldığını ve komitenin neye karar verebildiğini öğrenirsin.', why: 'Kuralları ve belgeleri anlamak, oyunun ne olduğunu bilince kolaylaşır.', items: [
      lesson('nedir', 'Her şeyin başı bu. MUN’un ne olduğunu ve komitede ne yapacağını öğrenirsin.'),
      lesson('komite', 'Komitenin yetkisini bilirsen önerilerin gerçekçi olur.')] },
    { id: 'konu', title: 'Konunu anla', learn: 'Sorunu, temel kelimeleri ve ülkelerin neyi tartıştığını öğrenirsin.', why: 'Konuyu bilmeden aranan kaynak zor bulunur, zor anlaşılır.', items: [
      { key: 'konu', title: c?.topic ? `“${c.topic}” rehberini oku` : 'Bir konu rehberi oku', why: 'Türkçe özetle başlarsan İngilizce kaynakları çok daha rahat okursun.', href: topicHref(c?.topic), done: c?.topic ? !!d.read?.includes(c.topic) : !!d.read?.length }] },
    { id: 'ulke', title: 'Ülkeni araştır', learn: 'Doğru kaynağı bulmayı ve ülkenin ne düşündüğünü çıkarmayı öğrenirsin.', why: 'Konuşman da yazın da ülkenin gerçek tutumuna dayanır.', items: [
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

/** Daha önce MUN’a katılmış öğrencinin atlayabileceği dersler */
export const basics = ['ders-nedir', 'ders-komite']

/** Konferans tarihi yokken ilk sayfadaki tek öneri. Yaklaşan position paper günü yoldaki sıranın önüne geçer. */
export function today(d: Data, c?: Conference, now = new Date()): Item | null {
  const path = learningPath(d, c), items = path.flatMap(s => s.items).filter(i => d.intro?.level !== 'some' || !basics.includes(i.key)), left = c ? daysUntil(c.deadline, now) : null
  const paper = items.find(i => i.href === '#yaz')!
  if (left !== null && left >= 0 && left <= 7 && !paper.done && !c!.done.includes('paper')) return { ...paper, why: left === 0 ? 'Position paper’ın son günü bugün. Önce onu bitir.' : `Position paper’ın son gününe ${left} gün kaldı. Önce onu bitir.` }
  return items.find(i => !i.done) ?? null
}
