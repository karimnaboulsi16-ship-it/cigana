import React from 'react';
import { FaqAccordion } from './components/FaqAccordion';
import { FixedActions } from './components/FixedActions';
import {
  DIFFERENTIALS,
  HOW_IT_WORKS_STEPS,
  INCLUDED_ITEMS,
  PACKAGES,
  PACKAGES_SECTION_ID,
  QUICK_QA,
  TESTIMONIAL_PRINTS,
  TOPIC_GROUPS,
  scrollToPackages,
} from './data/ciganaLuna';

export default function App() {
  const handleScrollToPackages = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToPackages();
  };

  return (
    <div className="mystic-bg min-h-screen text-white">
      <main>
        {/* 1) TOPO / HERO */}
        <section className="px-4 pt-16 pb-12">
          <div className="mx-auto max-w-[480px] text-center">
            <div className="mx-auto h-[160px] w-[160px] overflow-hidden rounded-full border-2 border-[#d4af37] bg-[#170d26] shadow-[0_0_32px_rgba(212,175,55,0.28)]">
              <img
                src="/assets/aistudio/Foto_de_perfil_da_Cigana_Luna_215a0ae3.jpg"
                alt="Cigana Luna"
                className="h-full w-full object-cover object-[50%_25%]"
              />
            </div>

            <p className="font-heading mt-4 text-2xl sm:text-[28px] font-bold tracking-tight text-white">
              🔮 Cigana Luna
            </p>

            <p className="mt-1.5 inline-flex items-center justify-center gap-2 text-[15px] font-medium text-[#e9e0f5]">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#22c55e]"
                aria-hidden="true"
              />
              <span>Atendendo agora</span>
            </p>

            <div className="mt-4">
              <p className="inline-block border-y border-[#d4af37]/50 px-3 py-1.5 text-xs sm:text-[13px] font-bold uppercase tracking-[0.08em] text-[#ebd070]">
                ✨ CONSULTA ONLINE COM SIGILO TOTAL ✨
              </p>
            </div>

            <h1
              className="font-heading mt-4 text-[31px] sm:text-[38px] font-bold leading-[1.16] tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Você vai entrar em 2027 com as{' '}
              <span className="text-[#d4af37]">MESMAS</span> dúvidas que te travaram em 2026?
            </h1>

            <p className="mt-4 text-[15px] sm:text-[17px] leading-relaxed text-[#e5dcf0]">
              Amor, traição, dinheiro, trabalho, futuro... A Cigana Luna abre o Baralho
              Cigano e responde o que está tirando o seu sono — direto no seu WhatsApp, em
              até 1 hora.
            </p>

            <div className="mt-5">
              <a
                href={`#${PACKAGES_SECTION_ID}`}
                onClick={handleScrollToPackages}
                className="btn-gold flex w-full items-center justify-center rounded-xl px-4 text-[15px] sm:text-base uppercase leading-snug text-center"
              >
                QUERO MINHAS RESPOSTAS AGORA
              </a>
            </div>

            <div className="mt-8 space-y-3 text-left">
              {QUICK_QA.map((item) => (
                <div
                  key={item.question}
                  className="rounded-2xl border border-[#d4af37]/25 bg-[#170d26]/90 px-4 py-3.5 text-[15px] leading-relaxed text-[#e5dcf0]"
                >
                  <strong className="font-semibold text-[#ebd070]">{item.question}</strong>{' '}
                  — {item.answer}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2) TEMAS / O QUE VOCÊ PODE PERGUNTAR */}
        <section id="temas" className="px-4 py-12 border-t border-white/10">
          <div className="mx-auto max-w-[480px]">
            <h2
              className="font-heading text-center text-[28px] sm:text-[32px] font-bold leading-tight text-[#d4af37]"
              style={{ textWrap: 'balance' }}
            >
              O que as cartas podem te mostrar
            </h2>
            <p className="mt-4 text-center text-[15px] sm:text-base leading-relaxed text-[#e5dcf0]">
              Essas são perguntas reais de quem já consultou. Se a sua dúvida é parecida, as
              cartas respondem:
            </p>

            <div className="mt-8 space-y-6">
              {TOPIC_GROUPS.map((group) => (
                <div
                  key={group.title}
                  className="rounded-2xl border border-[#d4af37]/25 bg-[#150b23]/95 p-5"
                >
                  <h3 className="font-heading text-lg font-bold text-white mb-4">
                    {group.title}
                  </h3>
                  <div className="space-y-2.5">
                    {group.questions.map((question) => (
                      <div
                        key={question}
                        className="rounded-2xl rounded-tl-sm border border-white/10 bg-[#231438] px-4 py-3 text-[15px] leading-snug text-white"
                      >
                        {question}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-7 text-center text-[15px] sm:text-base leading-relaxed text-[#ebd070]">
              Não achou a sua dúvida? Você pergunta do SEU jeito — a Luna responde sobre a
              sua vida, não um texto pronto.
            </p>
          </div>
        </section>

        {/* 3) COMO FUNCIONA */}
        <section id="como-funciona" className="px-4 py-12 border-t border-white/10">
          <div className="mx-auto max-w-[480px] md:max-w-[900px]">
            <h2
              className="font-heading text-center text-[28px] sm:text-[32px] font-bold leading-tight text-[#d4af37]"
              style={{ textWrap: 'balance' }}
            >
              Como funciona a sua consulta
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
              {HOW_IT_WORKS_STEPS.map((step) => (
                <div
                  key={step.title}
                  className="rounded-2xl border border-[#d4af37]/25 bg-[#170d26]/95 p-5 text-left"
                >
                  <p className="text-[17px] font-bold text-white leading-snug">
                    <span className="mr-2">{step.emoji}</span>
                    {step.title}
                  </p>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#e5dcf0]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4) PROVAS / PRINTS */}
        <section className="py-12 border-t border-white/10 overflow-hidden">
          <div className="mx-auto max-w-[480px] px-4">
            <h2
              className="font-heading text-center text-[28px] sm:text-[32px] font-bold leading-tight text-[#d4af37]"
              style={{ textWrap: 'balance' }}
            >
              Quem consultou, conta 💬
            </h2>
          </div>

          <div
            className="relative mx-auto mt-8 max-w-[960px] overflow-hidden select-none pointer-events-none"
            aria-label="Depoimentos em carrossel"
          >
            <div className="prints-marquee-track">
              {[...TESTIMONIAL_PRINTS, ...TESTIMONIAL_PRINTS].map((item, idx) => (
                <div
                  key={`${item.src}-${idx}`}
                  className="mr-4 h-[296px] w-[296px] sm:h-[320px] sm:w-[320px] shrink-0 overflow-hidden rounded-2xl border border-[#d4af37]/35 bg-[#150b23] shadow-[0_10px_28px_rgba(0,0,0,0.45)]"
                  aria-hidden={idx >= TESTIMONIAL_PRINTS.length}
                >
                  <img
                    src={item.src}
                    alt={idx < TESTIMONIAL_PRINTS.length ? item.alt : ''}
                    draggable={false}
                    className="h-full w-full object-cover object-bottom pointer-events-none select-none"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5) INCLUSO NA CONSULTA */}
        <section className="px-4 py-12 border-t border-white/10">
          <div className="mx-auto max-w-[480px]">
            <h2
              className="font-heading text-center text-[28px] sm:text-[32px] font-bold leading-tight text-[#d4af37]"
              style={{ textWrap: 'balance' }}
            >
              Tudo o que está incluso
            </h2>

            <ul className="mt-8 space-y-3 rounded-2xl border border-[#d4af37]/25 bg-[#170d26]/95 p-5 sm:p-6">
              {INCLUDED_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[15px] sm:text-base leading-relaxed text-white"
                >
                  <span className="font-bold text-[#d4af37] shrink-0" aria-hidden="true">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6) PACOTES / OFERTA */}
        <section id={PACKAGES_SECTION_ID} className="px-4 py-12 border-t border-white/10 scroll-mt-4">
          <div className="mx-auto max-w-[480px]">
            <h2
              className="font-heading text-center text-[28px] sm:text-[32px] font-bold leading-tight text-[#d4af37]"
              style={{ textWrap: 'balance' }}
            >
              Escolha sua consulta
            </h2>

            <div className="mt-8 space-y-5">
              {PACKAGES.map((pkg) =>
                pkg.featured ? (
                  <article
                    key={pkg.id}
                    className="rounded-3xl border-2 border-[#d4af37] bg-[#1e1030] px-6 py-8 text-center shadow-[0_12px_40px_rgba(212,175,55,0.22)]"
                  >
                    {pkg.badge && (
                      <p className="mb-3 inline-block rounded-lg bg-[#d4af37] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#0d0616]">
                        {pkg.badge}
                      </p>
                    )}
                    <h3 className="font-heading text-[24px] sm:text-[26px] font-bold text-white">
                      {pkg.title}
                    </h3>
                    <p className="font-heading mt-2 text-[42px] sm:text-[46px] font-extrabold leading-none text-[#ebd070] tabular-nums">
                      {pkg.price}
                    </p>
                    {pkg.description && (
                      <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#f1ebf8]">
                        {pkg.description}
                      </p>
                    )}
                    <a
                      href={pkg.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold mt-6 flex w-full items-center justify-center rounded-xl px-5 text-[15px] sm:text-base uppercase leading-snug text-center"
                    >
                      {pkg.buttonLabel}
                    </a>
                  </article>
                ) : (
                  <article
                    key={pkg.id}
                    className="rounded-2xl border border-[#d4af37]/30 bg-[#150b23]/95 px-5 py-6 text-center"
                  >
                    <h3 className="font-heading text-xl font-bold text-white">
                      {pkg.title} —{' '}
                      <span className="text-[#ebd070] tabular-nums">{pkg.price}</span>
                    </h3>
                    <a
                      href={pkg.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold mt-5 flex w-full items-center justify-center rounded-xl px-4 text-[15px] sm:text-base uppercase leading-snug text-center"
                    >
                      {pkg.buttonLabel}
                    </a>
                  </article>
                )
              )}
            </div>

            <p className="mt-6 text-center text-sm leading-relaxed text-[#d8cde6]">
              🔒 Pagamento 100% seguro • Pix ou cartão • As vagas do dia são limitadas: cada
              leitura é feita à mão, uma por uma
            </p>
          </div>
        </section>

        {/* 7) GARANTIA */}
        <section className="px-4 py-12 border-t border-white/10">
          <div className="mx-auto max-w-[480px]">
            <div className="rounded-2xl border border-[#d4af37]/40 bg-[#170d26]/95 px-6 py-8 text-center">
              <h2
                className="font-heading text-[24px] sm:text-[28px] font-bold leading-tight text-[#d4af37]"
                style={{ textWrap: 'balance' }}
              >
                Sua consulta está protegida 🛡️
              </h2>
              <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-white">
                Se a sua consulta não for entregue em até 1 hora, você recebe 100% do seu
                dinheiro de volta. Simples assim.
              </p>
            </div>
          </div>
        </section>

        {/* 8) DIFERENCIAIS */}
        <section className="px-4 py-12 border-t border-white/10">
          <div className="mx-auto max-w-[480px]">
            <h2
              className="font-heading text-center text-[28px] sm:text-[32px] font-bold leading-tight text-[#d4af37]"
              style={{ textWrap: 'balance' }}
            >
              Por que a Cigana Luna?
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-4">
              {DIFFERENTIALS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#d4af37]/25 bg-[#150b23]/95 p-5"
                >
                  <h3 className="text-[15px] font-extrabold uppercase tracking-wider text-[#ebd070]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#e5dcf0]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9) PERGUNTAS FREQUENTES */}
        <section id="faq" className="px-4 py-12 border-t border-white/10">
          <div className="mx-auto max-w-[480px]">
            <h2
              className="font-heading text-center text-[28px] sm:text-[32px] font-bold leading-tight text-[#d4af37]"
              style={{ textWrap: 'balance' }}
            >
              Perguntas Frequentes
            </h2>

            <div className="mt-8">
              <FaqAccordion />
            </div>
          </div>
        </section>

        {/* 10) FECHAMENTO */}
        <section className="px-4 py-14 border-t border-white/10">
          <div className="mx-auto max-w-[480px] text-center">
            <h2
              className="font-heading text-[30px] sm:text-[34px] font-bold leading-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Não vire o ano no escuro
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#e5dcf0]">
              Enquanto você tenta adivinhar sozinha o que essa pessoa sente e o que vem por
              aí, as cartas já têm a resposta. Pergunte hoje e entre em 2027 sabendo.
            </p>
            <div className="mt-7">
              <a
                href={`#${PACKAGES_SECTION_ID}`}
                onClick={handleScrollToPackages}
                className="btn-gold flex w-full items-center justify-center rounded-xl px-4 text-[15px] sm:text-base uppercase leading-snug text-center"
              >
                QUERO MINHAS RESPOSTAS AGORA
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* 11) RODAPÉ */}
      <footer className="border-t border-white/10 bg-[#090410] px-4 py-8 text-center">
        <div className="mx-auto max-w-[480px] space-y-2">
          <p className="text-[15px] font-medium text-[#e5dcf0]">
            Cigana Luna 🔮 — Atendimento online para todo o Brasil
          </p>
          <p className="text-sm text-[#b9abcb]">Conteúdo de entretenimento. © 2026</p>
        </div>
      </footer>

      <FixedActions />
    </div>
  );
}
