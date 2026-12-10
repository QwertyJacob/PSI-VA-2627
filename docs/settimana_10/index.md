# Settimana 10 — Dalla birreria Guinness a Stanford: campioni, stime e bootstrap

<style>
@media screen {
  .md-typeset .md-typeset__scrollwrap { overflow-x: auto; max-width: 100%; }
  .md-typeset div.arithmatex { overflow-x: auto; max-width: 100%; }
  .md-typeset mjx-assistive-mml { max-width: 100%; }
}
.s10-box { border: 1px solid var(--md-default-fg-color--lighter, #bbb); border-radius: 8px; padding: 12px 16px; margin: 1em 0; }
.s10-box label { display: inline-block; margin: 4px 18px 4px 0; }
.s10-box input[type=range] { vertical-align: middle; width: 150px; }
.s10-box select { font: inherit; padding: 2px 4px; }
.s10-box button { font: inherit; padding: 3px 12px; margin: 2px 6px 2px 0; border-radius: 6px; border: 1px solid var(--md-default-fg-color--lighter, #bbb); background: transparent; color: inherit; cursor: pointer; }
.s10-svg { width: 100%; max-width: 560px; display: block; margin: 8px auto; font-family: sans-serif; font-size: 13px; }
.s10-out { font-size: 0.95em; line-height: 1.55; }
.s10-out b.s10-blu { color: #4051b5; }
.s10-out b.s10-rosso { color: #e03a3a; }
[data-md-color-scheme="slate"] .s10-out b.s10-blu { color: #8c9eff; }
.s10-chips { display: flex; flex-wrap: wrap; gap: 6px; margin: 8px 0; }
.s10-chip { position: relative; min-width: 3.2em; text-align: center; padding: 4px 6px; border-radius: 6px; border: 1px solid #4051b5; font-variant-numeric: tabular-nums; }
.s10-chip.s10-preso { background: rgba(224, 122, 31, 0.25); border-color: #e07a1f; }
.s10-chip.s10-escluso { opacity: 0.35; border-style: dashed; }
.s10-chip sup { position: absolute; top: -8px; right: -6px; background: #e07a1f; color: #fff; border-radius: 8px; font-size: 0.75em; padding: 0 4px; }
</style>

*Fino a oggi conoscevamo la distribuzione e calcolavamo la probabilità dei dati. Che cosa possiamo dire della distribuzione quando abbiamo soltanto i dati? Quanto sono incerte le nostre stime, e come si misura questa incertezza quando nessuna formula è a portata di mano? Dalle case americane di Paolo Pellegrini ai cartoncini di William Gosset nella birreria Guinness, fino al computer di Bradley Efron a Stanford e al fondo troppo perfetto di Bernard Madoff.*

[:material-presentation: Apri le slide della Lezione 1](slides/index.html){ .md-button .md-button--primary target="_blank" }

Le slide della seconda lezione saranno aggiunte in seguito.

## Il percorso e ciò che è richiesto all’esame {: #esame }

In tutte le settimane passate abbiamo seguito la stessa direzione. Prima fissavamo un modello, cioè una distribuzione con i suoi numeri (una moneta con $p=1/2$, tempi esponenziali con media 10 ms, altezze normali con media e varianza date), e poi calcolavamo la probabilità di ciò che avremmo osservato. Anche nella Settimana 9 il teorema del limite centrale partiva da una media $\mu$ e da una varianza $\sigma^2$ note e ci diceva dove sarebbe caduta la media di $n$ osservazioni. Questa settimana giriamo la freccia. Abbiamo davanti dei dati, e la distribuzione che li ha prodotti è sconosciuta. Che cosa possiamo dire di lei? È il passaggio dalla probabilità alla **statistica**, e la domanda che lo accompagna è sempre la stessa: quanto ci possiamo fidare di ciò che diciamo?

Il lavoro è diviso in due parti, che corrispondono alle due lezioni. Nella prima parte diamo un nome alle cose: la popolazione, il campione, il parametro, lo stimatore e la stima. Scopriamo che uno stimatore è una variabile aleatoria, che cambia da un campione all’altro, e che la sua deviazione standard misura quanto è incerta la stima. Impariamo poi perché la varianza di un campione si calcola dividendo per $n-1$ e costruiamo il primo **intervallo di confidenza**. Nella seconda parte affrontiamo le stime per cui nessuna formula è comoda, come la deviazione standard o la correlazione di un campione, e impariamo il **bootstrap**: si chiede al computer di rifare migliaia di volte il campionamento, usando il campione stesso al posto della popolazione. Con il bootstrap costruiamo intervalli di confidenza per qualunque statistica, lo usiamo su dati veri, e infine ci chiediamo che cosa voglia dire, esattamente, la frase «al 95%».

Tre storie accompagnano le due lezioni. La prima lezione si apre nel 2005 a New York, dove un analista italiano, Paolo Pellegrini, guardò trent’anni di prezzi delle case americane e decise che gli ultimi anni non somigliavano a quelli di prima. La seconda lezione si apre a Stanford nel 1979, dove Bradley Efron propose di lasciare al computer il lavoro che gli statistici facevano con le formule, e si chiude con Harry Markopolos, che dal 1999 cercò per nove anni di convincere le autorità americane che i guadagni che il finanziere Bernard Madoff dichiarava ogni mese erano troppo belli per essere veri. Una quarta storia, quella di William Gosset, chimico della birreria Guinness, che nel 1908 scoprì che con pochi dati le stime ingannano più di quanto sembri, è nella Lettura A, facoltativa. Non devi ricordare date e nomi: le storie servono a capire perché le idee sono nate e quale problema risolvono.

All’esame devi saper spiegare con parole tue e con i simboli che cosa sono la popolazione, il campione i.i.d., il parametro, la statistica (o stimatore) e la stima, e perché uno stimatore è una variabile aleatoria, che con un altro campione prenderebbe un altro valore. Devi conoscere la definizione di stimatore corretto, sapere che la media campionaria e la varianza campionaria con il divisore $n-1$ sono stimatori corretti e saper spiegare a parole perché si divide per $n-1$; la dimostrazione è nel testo ma non è richiesta. Devi saper costruire e calcolare l’intervallo di confidenza per una media quando la deviazione standard è nota, $\bar x\pm z\,\sigma/\sqrt n$, con il ragionamento che lo ricava, e devi conoscere la definizione e il significato dell’**errore standard**, $\operatorname{SE}=s/\sqrt n$, e saperlo calcolare, anche per una proporzione. Devi sapere che, con $s$ al posto di $\sigma$, la regola 68–95–99,7 non si può usare con pochi dati. Devi saper descrivere a passi la procedura bootstrap che costruisce un intervallo di confidenza al 95% per una metrica osservata, per esempio un tempo di risposta, con il metodo dei percentili. Devi saper spiegare la differenza tra la lettura frequentista di un intervallo di confidenza (il 95% riguarda la procedura) e la lettura bayesiana di un intervallo di credibilità (il 95% riguarda il parametro), e saper dire quali frasi sul «95%» sono giuste e quali no. Infine devi saper dire quando l’errore standard e il bootstrap non meritano fiducia: dati dipendenti, come quelli di molte serie storiche, campioni molto piccoli, statistiche come il massimo.

La distribuzione $t$ di Student compare soltanto come un fatto: non sono richieste né le sue tabelle né le sue formule, e quando serve un suo valore critico il testo lo fornisce. Il calcolo esplicito dell’intervallo di credibilità per il sondaggio è soltanto mostrato: il meccanismo della distribuzione a posteriori si studia nella Settimana 12. Le due letture, la A sulla storia di Gosset e la B sul test di permutazione, sono facoltative. Per codice, widget e fonti valgono le [indicazioni generali per lo studio](../index.md#esame).

## Da dove ripartiamo {: #prima-di-cominciare }

Questa settimana usa soprattutto le Settimane 8 e 9. Dalla Settimana 8 ci serve il linguaggio delle variabili **indipendenti e identicamente distribuite**, in breve **i.i.d.**: $n$ variabili $X_1,\dots,X_n$ che non si influenzano a vicenda e hanno tutte la stessa distribuzione, con media $\mu$ e varianza $\sigma^2$ ([Settimana 8](../settimana_08/index.md#iid)). La loro media, la **media campionaria** $\bar X_n=(X_1+\cdots+X_n)/n$, ha media $\mu$ e varianza $\sigma^2/n$, quindi deviazione standard $\sigma/\sqrt n$ ([Settimana 8](../settimana_08/index.md#media-campionaria)). Ci serve anche la disuguaglianza di Čebyšëv, che vale per qualunque distribuzione con varianza finita: $P(|X-\mu|\ge k\sigma)\le1/k^2$, per esempio al più $1/9\approx11\%$ della massa di probabilità sta a tre o più deviazioni standard dal valore atteso ([Settimana 8](../settimana_08/index.md#cebysev)).

Dalla Settimana 9 ci serve il teorema del limite centrale: per $n$ grande, $\bar X_n$ è approssimativamente normale, $\bar X_n\approx\mathcal N(\mu,\sigma^2/n)$, qualunque sia la distribuzione delle osservazioni, purché abbia varianza finita ([Settimana 9](../settimana_09/index.md#enunciato)). Lo abbiamo usato al contrario per calcolare quante esecuzioni di un programma servono perché la media dei tempi cada entro mezzo secondo dal valore vero con probabilità del 95%: con $\sigma^2=4$ ne servivano 62, dalla formula $n\ge(z\sigma/\varepsilon)^2$ con $z=1{,}96$ ([Settimana 9](../settimana_09/index.md#quante-esecuzioni)). Ricordiamo anche il monito della stessa settimana: il teorema richiede osservazioni indipendenti ([Settimana 9](../settimana_09/index.md#serve-indipendenza)).

Dalla Settimana 6 ci servono la standardizzazione $z=(x-\mu)/\sigma$, la tabella di $\Phi$ e la regola 68–95–99,7 ([Settimana 6](../settimana_06/index.md#regola-empirica)), con il problema inverso, che cerca il valore $z$ corrispondente a una probabilità data ([Settimana 6](../settimana_06/index.md#quantili)). Dalla Settimana 7 ci serve il coefficiente di correlazione $\rho$, che misura quanto due grandezze variano insieme ([Settimana 7](../settimana_07/index.md#correlazione)); dalla Settimana 4 la **distribuzione di Bernoulli**, con media $p$ e varianza $p(1-p)$ ([Settimana 4](../settimana_04/index.md#indicatrici)).

Infine, due promesse. Nella [Settimana 5](../settimana_05/index.md#bortkiewicz) abbiamo calcolato la media dei 200 conteggi di Bortkiewicz, 0,61, e l’abbiamo usata come parametro della distribuzione di Poisson; nella [Settimana 1](../settimana_01/index.md) abbiamo incontrato due modi di intendere la probabilità, come proprietà del mondo e come misura della nostra incertezza. In entrambi i casi abbiamo rimandato una domanda: quando un numero calcolato sui dati prende il posto di un numero del modello, che cosa stiamo facendo, e con quale garanzia? È il tema di questa settimana.

## Atto I — Le case di Pellegrini: dai dati al modello {: #pellegrini }

Nel 2005 un gestore di fondi di New York, John Paulson, si convinse che i prezzi delle case negli Stati Uniti fossero gonfiati. Le banche americane avevano concesso moltissimi mutui a famiglie che faticavano a pagarli, e il meccanismo reggeva solo finché il prezzo delle case saliva: una famiglia in difficoltà poteva sempre vendere la casa, che valeva più del debito. Se i prezzi si fossero fermati, molte famiglie avrebbero smesso di pagare. Paulson chiese al suo analista, l’italiano Paolo Pellegrini, di controllare. Pellegrini prese l’indice ufficiale dei prezzi delle case dal 1975, lo divise per l’indice dei prezzi al consumo, cioè tolse l’inflazione, e guardò l’andamento. Il giornalista Gregory Zuckerman racconta così il momento della scoperta:

> «All’improvviso la risposta era chiara come il foglio che aveva davanti: tra il 1975 e il 2000 i prezzi delle case erano saliti di un misero 1,4% all’anno, al netto dell’inflazione. Ma nei cinque anni successivi, fino al 2005, erano schizzati di oltre il 7% all’anno. La conclusione: per tornare alla loro linea di tendenza storica, i prezzi delle case americane avrebbero dovuto scendere di quasi il 40%.»
> — G. Zuckerman, *The Greatest Trade Ever*, 2009, p. 107, citato in K. Gerardi, C. Foote e P. Willen, Federal Reserve Bank of Boston, 2010 (tradotto dall’inglese)

Paulson scommise sul crollo comprando contratti che pagavano se le famiglie avessero smesso di pagare i mutui. Nel 2007 i prezzi cominciarono a scendere, le famiglie smisero di pagare e il fondo di Paulson guadagnò circa 15 miliardi di dollari in un anno. Tra il 2006 e il 2012 le case americane persero circa un terzo del loro valore reale, e nel 2008 arrivò la crisi finanziaria mondiale.

Rifacciamo il conto di Pellegrini con un indice simile, quello che l’economista Robert Shiller calcola dal 1890 per le case americane, già diviso per l’inflazione e riscalato in modo che il 1890 valga 100. La figura mostra un punto per anno. Gli anni dal 1975 al 2000 sono blu: sono i dati che Pellegrini guardava come «la storia». Su quei 26 valori calcoliamo la media e la deviazione standard: la media è 116,4 e la deviazione standard è 7,6. La fascia colorata va dalla media meno tre deviazioni standard alla media più tre, cioè da 93,6 a 139,2.

<figure markdown="0">
<svg viewBox="0 0 580 300" style="width:100%;max-width:560px;display:block;margin:auto;font-family:sans-serif;font-size:13px" role="img" aria-label="Indice reale dei prezzi delle case negli Stati Uniti dal 1950 al 2022, una linea con un punto per anno. Gli anni dal 1975 al 2000 sono blu: oscillano tra 102 e 130, con media 116,4 e deviazione standard 7,6. Una fascia tratteggiata segna la media più e meno tre deviazioni standard, da 93,6 a 139,2. Dal 2002 i punti, arancioni, escono dalla fascia e salgono fino a 194,8 nel 2006, dieci deviazioni standard sopra la media; poi scendono a 131 nel 2012.">
<text x="290.0" y="16.0" text-anchor="middle" fill="currentColor" font-weight="bold">Le case americane, al netto dell’inflazione (1890 = 100)</text>
<rect x="55.0" y="153.1" width="505.0" height="56.0" fill="#4051b5" opacity="0.08"/>
<line x1="55.0" y1="153.1" x2="560.0" y2="153.1" stroke="#4051b5" stroke-width="1.2" stroke-dasharray="6,4" opacity="0.8"/>
<line x1="55.0" y1="181.1" x2="560.0" y2="181.1" stroke="#4051b5" stroke-width="1.2" opacity="0.8"/>
<line x1="55.0" y1="209.0" x2="560.0" y2="209.0" stroke="#4051b5" stroke-width="1.2" stroke-dasharray="6,4" opacity="0.8"/>
<text x="62.0" y="148.1" text-anchor="start" fill="#4051b5">media + 3s = 139,3</text>
<text x="62.0" y="176.1" text-anchor="start" fill="#4051b5">media 1975–2000 = 116,4</text>
<text x="62.0" y="224.0" text-anchor="start" fill="#4051b5">media − 3s = 93,5</text>
<polyline points="55.0,193.9 62.0,196.3 69.0,196.3 76.0,183.4 83.1,182.9 90.1,182.0 97.1,183.8 104.1,184.5 111.1,186.2 118.1,187.7 125.1,188.9 132.2,189.7 139.2,189.8 146.2,190.1 153.2,189.7 160.2,190.0 167.2,191.7 174.2,193.5 181.2,195.3 188.3,194.0 195.3,191.4 202.3,189.8 209.3,188.7 216.3,193.8 223.3,197.9 230.3,198.3 237.4,196.4 244.4,190.0 251.4,180.6 258.4,175.2 265.4,180.2 272.4,185.4 279.4,190.6 286.5,190.8 293.5,190.3 300.5,187.5 307.5,178.2 314.5,170.9 321.5,166.0 328.5,164.0 335.6,169.3 342.6,177.5 349.6,181.1 356.6,183.2 363.6,183.1 370.6,184.3 377.6,185.3 384.7,184.3 391.7,178.8 398.7,172.0 405.7,164.2 412.7,156.2 419.7,145.6 426.7,133.2 433.8,115.1 440.8,93.4 447.8,85.3 454.8,96.3 461.8,124.0 468.8,142.2 475.8,149.8 482.8,161.4 489.9,162.8 496.9,149.9 503.9,141.4 510.9,133.4 517.9,126.2 524.9,119.1 531.9,112.5 539.0,109.1 546.0,98.9 553.0,72.5 560.0,56.6" fill="none" stroke="currentColor" stroke-width="1" opacity="0.5"/>
<circle cx="55.0" cy="193.9" r="2.6" fill="currentColor" opacity="0.45"/>
<circle cx="62.0" cy="196.3" r="2.6" fill="currentColor" opacity="0.45"/>
<circle cx="69.0" cy="196.3" r="2.6" fill="currentColor" opacity="0.45"/>
<circle cx="76.0" cy="183.4" r="2.6" fill="currentColor" opacity="0.45"/>
<circle cx="83.1" cy="182.9" r="2.6" fill="currentColor" opacity="0.45"/>
<circle cx="90.1" cy="182.0" r="2.6" fill="currentColor" opacity="0.45"/>
<circle cx="97.1" cy="183.8" r="2.6" fill="currentColor" opacity="0.45"/>
<circle cx="104.1" cy="184.5" r="2.6" fill="currentColor" opacity="0.45"/>
<circle cx="111.1" cy="186.2" r="2.6" fill="currentColor" opacity="0.45"/>
<circle cx="118.1" cy="187.7" r="2.6" fill="currentColor" opacity="0.45"/>
<circle cx="125.1" cy="188.9" r="2.6" fill="currentColor" opacity="0.45"/>
<circle cx="132.2" cy="189.7" r="2.6" fill="currentColor" opacity="0.45"/>
<circle cx="139.2" cy="189.8" r="2.6" fill="currentColor" opacity="0.45"/>
<circle cx="146.2" cy="190.1" r="2.6" fill="currentColor" opacity="0.45"/>
<circle cx="153.2" cy="189.7" r="2.6" fill="currentColor" opacity="0.45"/>
<circle cx="160.2" cy="190.0" r="2.6" fill="currentColor" opacity="0.45"/>
<circle cx="167.2" cy="191.7" r="2.6" fill="currentColor" opacity="0.45"/>
<circle cx="174.2" cy="193.5" r="2.6" fill="currentColor" opacity="0.45"/>
<circle cx="181.2" cy="195.3" r="2.6" fill="currentColor" opacity="0.45"/>
<circle cx="188.3" cy="194.0" r="2.6" fill="currentColor" opacity="0.45"/>
<circle cx="195.3" cy="191.4" r="2.6" fill="currentColor" opacity="0.45"/>
<circle cx="202.3" cy="189.8" r="2.6" fill="currentColor" opacity="0.45"/>
<circle cx="209.3" cy="188.7" r="2.6" fill="currentColor" opacity="0.45"/>
<circle cx="216.3" cy="193.8" r="2.6" fill="currentColor" opacity="0.45"/>
<circle cx="223.3" cy="197.9" r="2.6" fill="currentColor" opacity="0.45"/>
<circle cx="230.3" cy="198.3" r="2.6" fill="#4051b5"/>
<circle cx="237.4" cy="196.4" r="2.6" fill="#4051b5"/>
<circle cx="244.4" cy="190.0" r="2.6" fill="#4051b5"/>
<circle cx="251.4" cy="180.6" r="2.6" fill="#4051b5"/>
<circle cx="258.4" cy="175.2" r="2.6" fill="#4051b5"/>
<circle cx="265.4" cy="180.2" r="2.6" fill="#4051b5"/>
<circle cx="272.4" cy="185.4" r="2.6" fill="#4051b5"/>
<circle cx="279.4" cy="190.6" r="2.6" fill="#4051b5"/>
<circle cx="286.5" cy="190.8" r="2.6" fill="#4051b5"/>
<circle cx="293.5" cy="190.3" r="2.6" fill="#4051b5"/>
<circle cx="300.5" cy="187.5" r="2.6" fill="#4051b5"/>
<circle cx="307.5" cy="178.2" r="2.6" fill="#4051b5"/>
<circle cx="314.5" cy="170.9" r="2.6" fill="#4051b5"/>
<circle cx="321.5" cy="166.0" r="2.6" fill="#4051b5"/>
<circle cx="328.5" cy="164.0" r="2.6" fill="#4051b5"/>
<circle cx="335.6" cy="169.3" r="2.6" fill="#4051b5"/>
<circle cx="342.6" cy="177.5" r="2.6" fill="#4051b5"/>
<circle cx="349.6" cy="181.1" r="2.6" fill="#4051b5"/>
<circle cx="356.6" cy="183.2" r="2.6" fill="#4051b5"/>
<circle cx="363.6" cy="183.1" r="2.6" fill="#4051b5"/>
<circle cx="370.6" cy="184.3" r="2.6" fill="#4051b5"/>
<circle cx="377.6" cy="185.3" r="2.6" fill="#4051b5"/>
<circle cx="384.7" cy="184.3" r="2.6" fill="#4051b5"/>
<circle cx="391.7" cy="178.8" r="2.6" fill="#4051b5"/>
<circle cx="398.7" cy="172.0" r="2.6" fill="#4051b5"/>
<circle cx="405.7" cy="164.2" r="2.6" fill="#4051b5"/>
<circle cx="412.7" cy="156.2" r="2.6" fill="#e07a1f"/>
<circle cx="419.7" cy="145.6" r="2.6" fill="#e07a1f"/>
<circle cx="426.7" cy="133.2" r="2.6" fill="#e07a1f"/>
<circle cx="433.8" cy="115.1" r="2.6" fill="#e07a1f"/>
<circle cx="440.8" cy="93.4" r="2.6" fill="#e07a1f"/>
<circle cx="447.8" cy="85.3" r="2.6" fill="#e07a1f"/>
<circle cx="454.8" cy="96.3" r="2.6" fill="#e07a1f"/>
<circle cx="461.8" cy="124.0" r="2.6" fill="#e07a1f"/>
<circle cx="468.8" cy="142.2" r="2.6" fill="#e07a1f"/>
<circle cx="475.8" cy="149.8" r="2.6" fill="#e07a1f"/>
<circle cx="482.8" cy="161.4" r="2.6" fill="#e07a1f"/>
<circle cx="489.9" cy="162.8" r="2.6" fill="#e07a1f"/>
<circle cx="496.9" cy="149.9" r="2.6" fill="#e07a1f"/>
<circle cx="503.9" cy="141.4" r="2.6" fill="#e07a1f"/>
<circle cx="510.9" cy="133.4" r="2.6" fill="#e07a1f"/>
<circle cx="517.9" cy="126.2" r="2.6" fill="#e07a1f"/>
<circle cx="524.9" cy="119.1" r="2.6" fill="#e07a1f"/>
<circle cx="531.9" cy="112.5" r="2.6" fill="#e07a1f"/>
<circle cx="539.0" cy="109.1" r="2.6" fill="#e07a1f"/>
<circle cx="546.0" cy="98.9" r="2.6" fill="#e07a1f"/>
<circle cx="553.0" cy="72.5" r="2.6" fill="#e07a1f"/>
<circle cx="560.0" cy="56.6" r="2.6" fill="#e07a1f"/>
<text x="441.8" y="83.3" text-anchor="end" fill="#e03a3a" font-weight="bold">2006: 194,8 (10 s sopra la media)</text>
<line x1="55.0" y1="250.0" x2="560.0" y2="250.0" stroke="currentColor" stroke-width="1"/>
<line x1="55.0" y1="250.0" x2="55.0" y2="30.0" stroke="currentColor" stroke-width="1"/>
<line x1="55.0" y1="250.0" x2="55.0" y2="255.0" stroke="currentColor" stroke-width="1"/>
<text x="55.0" y="268.0" text-anchor="middle" fill="currentColor">1950</text>
<line x1="125.1" y1="250.0" x2="125.1" y2="255.0" stroke="currentColor" stroke-width="1"/>
<text x="125.1" y="268.0" text-anchor="middle" fill="currentColor">1960</text>
<line x1="195.3" y1="250.0" x2="195.3" y2="255.0" stroke="currentColor" stroke-width="1"/>
<text x="195.3" y="268.0" text-anchor="middle" fill="currentColor">1970</text>
<line x1="265.4" y1="250.0" x2="265.4" y2="255.0" stroke="currentColor" stroke-width="1"/>
<text x="265.4" y="268.0" text-anchor="middle" fill="currentColor">1980</text>
<line x1="335.6" y1="250.0" x2="335.6" y2="255.0" stroke="currentColor" stroke-width="1"/>
<text x="335.6" y="268.0" text-anchor="middle" fill="currentColor">1990</text>
<line x1="405.7" y1="250.0" x2="405.7" y2="255.0" stroke="currentColor" stroke-width="1"/>
<text x="405.7" y="268.0" text-anchor="middle" fill="currentColor">2000</text>
<line x1="475.8" y1="250.0" x2="475.8" y2="255.0" stroke="currentColor" stroke-width="1"/>
<text x="475.8" y="268.0" text-anchor="middle" fill="currentColor">2010</text>
<line x1="546.0" y1="250.0" x2="546.0" y2="255.0" stroke="currentColor" stroke-width="1"/>
<text x="546.0" y="268.0" text-anchor="middle" fill="currentColor">2020</text>
<line x1="50.0" y1="250.0" x2="55.0" y2="250.0" stroke="currentColor" stroke-width="1"/>
<text x="47.0" y="254.0" text-anchor="end" fill="currentColor">60</text>
<line x1="50.0" y1="213.3" x2="55.0" y2="213.3" stroke="currentColor" stroke-width="1"/>
<text x="47.0" y="217.3" text-anchor="end" fill="currentColor">90</text>
<line x1="50.0" y1="176.7" x2="55.0" y2="176.7" stroke="currentColor" stroke-width="1"/>
<text x="47.0" y="180.7" text-anchor="end" fill="currentColor">120</text>
<line x1="50.0" y1="140.0" x2="55.0" y2="140.0" stroke="currentColor" stroke-width="1"/>
<text x="47.0" y="144.0" text-anchor="end" fill="currentColor">150</text>
<line x1="50.0" y1="103.3" x2="55.0" y2="103.3" stroke="currentColor" stroke-width="1"/>
<text x="47.0" y="107.3" text-anchor="end" fill="currentColor">180</text>
<line x1="50.0" y1="66.7" x2="55.0" y2="66.7" stroke="currentColor" stroke-width="1"/>
<text x="47.0" y="70.7" text-anchor="end" fill="currentColor">210</text>
<line x1="50.0" y1="30.0" x2="55.0" y2="30.0" stroke="currentColor" stroke-width="1"/>
<text x="47.0" y="34.0" text-anchor="end" fill="currentColor">240</text>
<text x="290.0" y="294.0" text-anchor="middle" fill="currentColor">blu: gli anni 1975–2000 usati per stimare media e s; arancione: gli anni dopo il 2000</text>
</svg>
<figcaption>Indice reale dei prezzi delle case negli Stati Uniti (R. Shiller), un punto per anno. La fascia è media ± 3 s calcolate sui 26 anni dal 1975 al 2000. Dal 2002 i punti escono dalla fascia; nel 2006 il valore è circa 10 s sopra la media.</figcaption>
</figure>

Dal 2002 i punti escono dalla fascia, e nel 2006 l’indice vale 194,8: dista dalla media $194{,}8-116{,}4=78{,}4$, cioè $78{,}4/7{,}6\approx10$ deviazioni standard. Proviamo a leggere questo numero con gli strumenti che abbiamo. Supponiamo per un momento che il valore di ogni anno sia un’estrazione indipendente da **una stessa distribuzione**, con media $\mu$ e deviazione standard $\sigma$, e che i numeri 116,4 e 7,6 siano proprio $\mu$ e $\sigma$. Non sappiamo nulla della forma di questa distribuzione, ma la disuguaglianza di Čebyšëv vale per tutte: la probabilità che un valore cada a dieci o più deviazioni standard dalla media è al più $1/10^2=1/100$. Se poi la distribuzione fosse una campana, la probabilità sarebbe così piccola da non avere senso pratico. Il 2006, dunque, non somiglia a un’estrazione dalla distribuzione che ha prodotto gli anni dal 1975 al 2000. È questo, tradotto nel nostro linguaggio, ciò che Pellegrini vide sul foglio.

Fermiamoci però su due parole della frase precedente, perché contengono tutta la settimana. La prima parola è «supponiamo che 116,4 e 7,6 siano $\mu$ e $\sigma$». Non lo sono. Sono due numeri calcolati su 26 dati: con altri 26 anni sarebbero venuti diversi. Il valore vero della media, quello della distribuzione, resta sconosciuto, e ciò che abbiamo in mano è una sua **stima**. Quanto può essere lontana dal valore vero? Se la vera deviazione standard fosse 12 invece di 7,6, il 2006 sarebbe a sei deviazioni standard e non a dieci. Per dire qualcosa di onesto serve misurare l’incertezza delle stime: è il lavoro dell’Atto III.

La seconda parola è «indipendente e da una stessa distribuzione». Guardando la figura si capisce subito che per i livelli dei prezzi l’ipotesi è discutibile: ogni punto è molto vicino al precedente, e l’indice sale e scende lentamente, a onde di parecchi anni. Un anno caro è quasi sempre seguito da un anno caro. Se i valori fossero estrazioni indipendenti dalla stessa distribuzione, i punti salterebbero su e giù attorno alla media senza memoria, come i lanci di un dado. Pellegrini non lavorava sui valori ma sulla loro tendenza, e il problema resta: tutta la sua scommessa si reggeva sull’ipotesi che, dopo la bolla, i prezzi sarebbero tornati a comportarsi come estrazioni dalla distribuzione di prima. Gli economisti della Federal Reserve di Boston, che citano il passo di Zuckerman, commentano: «quei fatti sono indiscutibili, ma la logica che ne seguiva avrebbe fatto prendere zero ai due investitori in un esame di finanza della triennale». Nessuna legge obbliga un prezzo di mercato a tornare alla sua media storica. I dati dicevano, con molta forza, che il processo era cambiato; non dicevano se e quando sarebbe tornato indietro. Paulson e Pellegrini ebbero ragione, ma la statistica, da sola, non poteva garantirlo.

In questa storia si vede il ribaltamento che dà il titolo alla settimana. Fino a oggi andavamo **dal modello ai dati**: conoscendo $\mu$ e $\sigma$, calcolavamo quanto è probabile osservare un valore lontano. Pellegrini fa il viaggio opposto, **dai dati al modello**: ha 26 numeri, ne ricava una media e una deviazione standard, e con questi giudica i dati nuovi. È il lavoro della statistica. Per farlo bene dobbiamo rispondere a tre domande, che ci accompagneranno fino alla fine della settimana. Quando una serie di numeri si può trattare come un campione di una sola distribuzione? Quanto sono incerte le stime che ne ricaviamo? E come si misura questa incertezza quando nessuna formula ci aiuta?

## Atto II — Popolazione, campione, parametro e stima {: #campione }

Partiamo da un esempio molto più piccolo e molto più vicino a noi. Qualche anno fa gli studenti di questo corso chiesero di spostare una lezione dal martedì al mercoledì, e il docente fece un sondaggio tra i frequentanti. Risposero in 34. Gli scopi del sondaggio erano due, e conviene distinguerli subito. Il primo era sapere che cosa pensavano quei 34 studenti, e per questo basta contare. Il secondo, quello che interessa davvero, era farsi un’idea della preferenza di **tutti** gli studenti del corso, anche di quelli che non avevano risposto. Le risposte furono 24 sì, 5 no e 5 «mi è indifferente». Per avere una domanda a due risposte, contiamo come sì due degli indifferenti, più o meno la metà, e come no gli altri tre: otteniamo 26 sì e 8 no.

Per ragionare con la probabilità ci serve un modello. Scegliamo uno studente a caso tra tutti quelli del corso e chiamiamo $X$ la sua risposta, con $X=1$ se preferisce spostare la lezione e $X=0$ se no. $X$ è una variabile bernoulliana, con un parametro $p$ che è la probabilità che uno studente scelto a caso risponda sì; il valore atteso è $\mathbb{E}[X]=p$ e la varianza è $\operatorname{Var}(X)=p(1-p)$. Il numero $p$ coincide con la frazione di studenti di tutto il corso che preferiscono spostare la lezione: è il numero che vogliamo conoscere, e che nessuno conosce. Le 34 risposte sono i valori di 34 variabili $X_1,\dots,X_{34}$, una per ogni studente che ha risposto.

### Il campione: n variabili, una sola distribuzione {: #campione-iid }

Diamo ora un nome preciso a ciascun pezzo. La **popolazione** è l’insieme di cui vogliamo sapere qualcosa: tutti gli studenti del corso, tutte le richieste che un server riceverà, tutte le famiglie inglesi con un padre e un figlio adulti. Nel linguaggio della probabilità la popolazione si descrive con una distribuzione, che chiamiamo $F$: la distribuzione del valore che osserviamo su un elemento scelto a caso. Per il sondaggio, $F$ è la distribuzione di Bernoulli di parametro $p$.

Un **campione** di dimensione $n$ è un elenco di $n$ variabili aleatorie $X_1,\dots,X_n$ indipendenti e tutte con la stessa distribuzione $F$, cioè un elenco di variabili i.i.d. con distribuzione $F$. Si dice anche campione **casuale**, o campione i.i.d. L’indipendenza vuol dire che il valore di uno non dice nulla sul valore di un altro; la stessa distribuzione vuol dire che ogni elemento del campione è come un’estrazione a caso dalla stessa popolazione. Quando il campione è stato raccolto, le variabili hanno preso dei valori, che scriviamo con le lettere minuscole: $x_1,\dots,x_n$ sono i **valori osservati**, cioè i numeri che abbiamo effettivamente raccolto e che il nostro programma legge. La distinzione tra maiuscole e minuscole è importante e la useremo sempre: $X_i$ è la variabile aleatoria, che prima del sondaggio può valere 0 o 1; $x_i$ è il numero che lo studente $i$ ha effettivamente risposto.

Perché insistiamo tanto sulle due ipotesi? Perché tutto ciò che sappiamo sulle medie, dalla legge dei grandi numeri al teorema del limite centrale, è stato dimostrato per variabili i.i.d. Se il sondaggio fosse stato fatto soltanto tra gli studenti seduti in prima fila, o se gli studenti si fossero messi d’accordo prima di rispondere, le 34 risposte non sarebbero un campione della popolazione del corso, e nessuna delle formule che seguono varrebbe.

La frase vale anche per i dati che arrivano uno dopo l’altro nel tempo, come i prezzi delle case. Una serie storica, cioè un elenco di valori misurati a istanti successivi, è un campione soltanto se possiamo pensare che ogni valore venga dalla stessa distribuzione e non dipenda dai precedenti. A volte è un’ipotesi ragionevole, a volte è chiaramente falsa. Guarda le tre serie della figura e prova a decidere prima di leggere oltre.

<figure markdown="0">
<svg viewBox="0 0 580 250" style="width:100%;max-width:560px;display:block;margin:auto;font-family:sans-serif;font-size:13px" role="img" aria-label="Tre serie mensili affiancate. A sinistra il valore dell’indice S&amp;P 500 dal 1995 al 2008: sale fino al 2000, crolla, risale fino al 2007 e crolla di nuovo; i mesi vicini hanno valori vicini. Al centro il rendimento mensile dello stesso indice, cioè la variazione percentuale da un mese al successivo: oscilla attorno allo zero con la stessa ampiezza in tutto il periodo, senza un andamento. A destra le notti trascorse in alberghi e campeggi in Italia dal 2010 al 2019, in milioni: ogni estate un picco alto, ogni inverno un minimo, sempre nello stesso punto dell’anno.">
<text x="120.0" y="32.0" text-anchor="middle" fill="currentColor" font-weight="bold">S&amp;P 500: valore</text>
<line x1="45.0" y1="190.0" x2="195.0" y2="190.0" stroke="currentColor" stroke-width="1"/>
<line x1="45.0" y1="40.0" x2="45.0" y2="190.0" stroke="currentColor" stroke-width="1"/>
<polyline points="45.0,179.7 45.9,177.6 46.8,176.0 47.7,174.3 48.6,172.1 49.5,170.7 50.4,168.7 51.3,168.7 52.2,166.0 53.1,166.3 54.0,163.5 54.9,162.2 55.8,159.8 56.7,159.3 57.6,158.7 58.5,157.6 59.4,155.8 60.3,155.7 61.2,159.3 62.1,157.9 63.0,153.7 63.9,151.5 64.8,145.3 65.7,147.3 66.6,141.8 67.5,141.3 68.4,145.3 69.3,140.0 70.1,134.4 71.0,130.0 71.9,121.7 72.8,128.2 73.7,122.5 74.6,126.4 75.5,121.5 76.4,119.7 77.3,118.5 78.2,110.3 79.1,104.0 80.0,102.8 80.9,105.3 81.8,100.1 82.7,101.7 83.6,121.3 84.5,114.1 85.4,104.4 86.3,96.6 87.2,88.7 88.1,82.7 89.0,87.6 89.9,81.9 90.8,76.0 91.7,80.0 92.6,71.5 93.5,76.8 94.4,77.8 95.3,82.3 96.2,72.7 97.1,69.6 98.0,59.9 98.9,68.9 99.8,72.3 100.7,56.4 101.6,62.0 102.5,65.8 103.4,61.7 104.3,64.6 105.2,54.1 106.1,63.9 107.0,64.7 107.9,78.4 108.8,77.8 109.7,72.3 110.6,87.4 111.5,97.0 112.4,86.3 113.3,85.5 114.2,89.3 115.1,90.9 116.0,100.2 116.9,111.3 117.8,109.0 118.7,99.5 119.6,98.4 120.4,100.6 121.3,103.4 122.2,98.5 123.1,107.0 124.0,108.1 124.9,117.4 125.8,126.8 126.7,126.2 127.6,138.3 128.5,129.9 129.4,123.8 130.3,130.6 131.2,133.5 132.1,135.2 133.0,134.4 133.9,126.1 134.8,120.6 135.7,119.2 136.6,117.3 137.5,115.2 138.4,116.7 139.3,110.1 140.2,109.2 141.1,102.8 142.0,100.5 142.9,98.8 143.8,101.1 144.7,103.3 145.6,101.7 146.5,99.3 147.4,104.0 148.3,103.7 149.2,102.5 150.1,100.6 151.0,95.4 151.9,90.8 152.8,94.5 153.7,91.8 154.6,94.5 155.5,97.4 156.4,93.2 157.3,93.3 158.2,88.1 159.1,89.8 160.0,88.8 160.9,91.4 161.8,86.3 162.7,86.4 163.6,82.6 164.5,82.6 165.4,80.8 166.3,79.0 167.2,83.8 168.1,83.8 169.0,83.0 169.9,79.8 170.7,75.9 171.6,70.9 172.5,68.2 173.4,66.1 174.3,63.7 175.2,67.4 176.1,65.7 177.0,58.4 177.9,52.6 178.8,55.9 179.7,61.6 180.6,59.4 181.5,53.1 182.4,50.3 183.3,58.5 184.2,60.1 185.1,70.8 186.0,76.6 186.9,77.5 187.8,70.0 188.7,68.2 189.6,82.6 190.5,84.1 191.4,82.3 192.3,96.2 193.2,119.9 194.1,128.6 195.0,127.8" fill="none" stroke="#4051b5" stroke-width="1.2"/>
<text x="41.0" y="48.0" text-anchor="end" fill="currentColor">1549</text>
<text x="41.0" y="190.0" text-anchor="end" fill="currentColor">470</text>
<text x="120.0" y="206.0" text-anchor="middle" fill="currentColor">1995–2008</text>
<text x="310.0" y="32.0" text-anchor="middle" fill="currentColor" font-weight="bold">S&amp;P 500: variazione %</text>
<line x1="235.0" y1="190.0" x2="385.0" y2="190.0" stroke="currentColor" stroke-width="1"/>
<line x1="235.0" y1="40.0" x2="235.0" y2="190.0" stroke="currentColor" stroke-width="1"/>
<line x1="235.0" y1="97.3" x2="385.0" y2="97.3" stroke="currentColor" stroke-width="0.8" stroke-dasharray="3,3" opacity="0.6"/>
<polyline points="235.0,85.5 235.9,79.8 236.8,84.1 237.7,83.8 238.6,79.7 239.5,87.0 240.4,81.9 241.3,97.5 242.2,77.9 243.1,99.8 244.0,77.4 244.9,88.9 245.8,81.5 246.7,94.0 247.6,93.5 248.5,90.8 249.4,86.2 250.3,96.2 251.2,119.6 252.1,88.2 253.0,71.0 253.9,84.7 254.8,61.7 255.7,107.8 256.6,67.5 257.5,94.5 258.4,118.0 259.3,69.0 260.1,68.9 261.0,76.2 261.9,59.4 262.8,125.3 263.7,71.5 264.6,114.1 265.5,75.7 266.4,89.7 267.3,92.4 268.2,63.1 269.1,73.1 270.0,92.9 270.9,106.5 271.8,78.2 272.7,103.0 273.6,168.2 274.5,67.0 275.4,58.3 276.3,68.6 277.2,69.9 278.1,77.4 279.0,113.0 279.9,78.5 280.8,78.9 281.7,109.5 282.6,70.9 283.5,112.9 284.4,100.4 285.3,111.2 286.2,67.0 287.1,88.1 288.0,69.2 288.9,122.1 289.8,107.1 290.7,50.3 291.6,112.3 292.5,108.0 293.4,85.7 294.3,105.3 295.2,67.8 296.1,123.3 297.0,99.7 297.9,136.2 298.8,95.4 299.7,80.5 300.6,142.2 301.5,128.5 302.4,60.0 303.3,94.9 304.2,109.5 305.1,102.6 306.0,128.5 306.9,137.0 307.8,88.5 308.7,60.8 309.6,93.7 310.4,104.9 311.3,107.4 312.2,79.5 313.1,127.2 314.0,101.8 314.9,132.5 315.8,135.7 316.7,95.0 317.6,150.8 318.5,55.3 319.4,69.6 320.3,126.7 321.2,110.7 322.1,105.6 323.0,93.3 323.9,58.0 324.8,72.6 325.7,91.8 326.6,89.5 327.5,88.7 328.4,103.1 329.3,70.6 330.2,93.9 331.1,72.7 332.0,88.9 332.9,91.4 333.8,105.3 334.7,105.5 335.6,91.5 336.5,88.6 337.4,114.0 338.3,96.2 339.2,92.8 340.1,90.5 341.0,78.6 341.9,81.6 342.8,109.6 343.7,88.2 344.6,106.6 345.5,107.1 346.4,82.8 347.3,97.4 348.2,79.9 349.1,102.8 350.0,94.0 350.9,106.0 351.8,80.2 352.7,97.8 353.6,85.0 354.5,97.1 355.4,91.9 356.3,91.4 357.2,112.4 358.1,97.3 359.0,94.9 359.9,87.0 360.7,85.4 361.6,82.0 362.5,89.3 363.4,91.2 364.3,90.5 365.2,108.0 366.1,92.5 367.0,76.3 367.9,81.5 368.8,106.0 369.7,112.9 370.6,91.1 371.5,79.9 372.4,90.1 373.3,118.7 374.2,101.5 375.1,127.1 376.0,114.2 376.9,100.2 377.8,74.2 378.7,92.2 379.6,139.1 380.5,102.1 381.4,91.4 382.3,141.5 383.2,179.7 384.1,133.7 385.0,93.5" fill="none" stroke="#2e9e5b" stroke-width="1.2"/>
<text x="231.0" y="48.0" text-anchor="end" fill="currentColor">10</text>
<text x="231.0" y="190.0" text-anchor="end" fill="currentColor">−19</text>
<text x="310.0" y="206.0" text-anchor="middle" fill="currentColor">1995–2008</text>
<text x="500.0" y="32.0" text-anchor="middle" fill="currentColor" font-weight="bold">Italia: notti (milioni)</text>
<line x1="425.0" y1="190.0" x2="575.0" y2="190.0" stroke="currentColor" stroke-width="1"/>
<line x1="425.0" y1="40.0" x2="425.0" y2="190.0" stroke="currentColor" stroke-width="1"/>
<polyline points="425.0,173.6 426.3,172.6 427.5,168.7 428.8,162.7 430.0,150.5 431.3,125.1 432.6,78.6 433.8,58.5 435.1,130.6 436.3,162.8 437.6,179.7 438.9,176.3 440.1,172.4 441.4,173.8 442.6,167.8 443.9,159.5 445.2,154.3 446.4,116.9 447.7,75.3 448.9,55.7 450.2,127.2 451.5,160.8 452.7,179.6 454.0,176.3 455.3,172.7 456.5,173.2 457.8,168.6 459.0,159.4 460.3,152.1 461.6,121.5 462.8,77.9 464.1,58.7 465.3,128.5 466.6,163.0 467.9,178.9 469.1,176.1 470.4,174.4 471.6,173.6 472.9,166.6 474.2,165.2 475.4,149.1 476.7,124.7 477.9,78.9 479.2,59.1 480.5,129.0 481.7,162.4 483.0,178.7 484.2,175.7 485.5,173.9 486.8,174.2 488.0,168.4 489.3,159.4 490.5,152.4 491.8,120.4 493.1,83.1 494.3,58.8 495.6,128.6 496.8,162.1 498.1,179.5 499.4,175.1 500.6,173.5 501.9,172.4 503.2,169.0 504.4,160.9 505.7,144.8 506.9,120.8 508.2,76.4 509.5,54.1 510.7,124.4 512.0,159.6 513.2,178.5 514.5,174.7 515.8,172.6 517.0,170.4 518.3,163.0 519.5,162.8 520.8,145.5 522.1,120.5 523.3,72.5 524.6,52.4 525.8,122.7 527.1,157.5 528.4,177.8 529.6,173.3 530.9,171.3 532.1,170.5 533.4,166.5 534.7,151.9 535.9,149.1 537.2,108.5 538.4,68.1 539.7,50.8 541.0,120.8 542.2,155.8 543.5,175.7 544.7,170.6 546.0,169.9 547.3,168.4 548.5,161.8 549.8,154.0 551.1,139.8 552.3,111.4 553.6,68.4 554.8,52.2 556.1,119.4 557.4,155.4 558.6,174.3 559.9,169.9 561.1,169.6 562.4,168.4 563.7,162.5 564.9,149.9 566.2,145.4 567.4,104.0 568.7,67.9 570.0,50.3 571.2,118.1 572.5,152.3 573.7,173.4 575.0,169.2" fill="none" stroke="#e07a1f" stroke-width="1.2"/>
<text x="421.0" y="48.0" text-anchor="end" fill="currentColor">85</text>
<text x="421.0" y="190.0" text-anchor="end" fill="currentColor">12</text>
<text x="500.0" y="206.0" text-anchor="middle" fill="currentColor">2010–2019</text>
<text x="290.0" y="240.0" text-anchor="middle" fill="currentColor">Quale delle tre si può leggere come un campione di una sola distribuzione?</text>
</svg>
<figcaption>Tre serie mensili vere: il valore dell’indice di borsa S&amp;P 500 (1995–2008), la sua variazione percentuale da un mese al successivo, nello stesso periodo, le notti trascorse in strutture turistiche in Italia (2010–2019). Fonti: Yahoo Finance, Eurostat.</figcaption>
</figure>

La serie di sinistra è il valore dell’indice di borsa S&P 500, che riassume il prezzo delle azioni delle 500 maggiori aziende americane, mese per mese dal 1995 al 2008. Non è un campione di una sola distribuzione: sale per anni, crolla, risale, e ogni mese vale quasi quanto il mese prima. Se misuriamo la correlazione tra il valore di un mese e quello del mese successivo, otteniamo 0,97: conoscere un mese dice quasi tutto sul successivo. La serie di destra, le notti trascorse negli alberghi e nei campeggi italiani, non lo è nemmeno, per una ragione diversa: ogni agosto ha un picco e ogni gennaio un minimo, quindi il mese dell’anno cambia la distribuzione, e agosto non è un’estrazione dalla stessa popolazione di febbraio. La serie centrale è la variazione percentuale del S&P 500 da un mese al successivo, che nel linguaggio della finanza si chiama **rendimento** mensile. Per esempio, se in un mese l’indice passa da 1000 a 1020 punti, il rendimento di quel mese è del 2%; se scende da 1000 a 990 punti, è del −1%. Oscilla attorno allo zero con un’ampiezza che resta più o meno la stessa per tutto il periodo, senza un andamento e senza stagioni, e la correlazione tra un mese e il successivo è appena 0,11. È la sola delle tre che si può trattare, con buona approssimazione, come un campione: 168 estrazioni da una stessa distribuzione, con media circa 0,5% e deviazione standard circa 4,4%. Si noti che i dati di partenza sono gli stessi della serie di sinistra: è la domanda che ci facciamo, sulle variazioni e non sui livelli, a rendere ragionevole l’ipotesi.

Un campione può anche essere fatto di coppie. Nel 1903 il matematico Karl Pearson e la sua collaboratrice Alice Lee pubblicarono le altezze di 1078 coppie di padri e figli adulti, raccolte in famiglie inglesi, per rispondere con molti più dati alla domanda di Galton che abbiamo incontrato nella [Settimana 7](../settimana_07/index.md#galton): quanto somiglia l’altezza di un figlio a quella del padre? Qui ogni elemento del campione è una coppia $(X_i,Y_i)$, con $X_i$ l’altezza del padre e $Y_i$ quella del figlio della famiglia $i$. È ragionevole ipotizzare che le coppie siano indipendenti tra loro e che abbiano tutte la stessa distribuzione congiunta, ma dentro una coppia le due altezze sono legate: è proprio quel legame che Pearson e Lee volevano misurare.

### Parametro, statistica e stima {: #stima }

Un **parametro** è un numero che descrive la popolazione, cioè un numero calcolato dalla distribuzione $F$. Per il sondaggio il parametro è $p$; per i rendimenti mensili del S&P 500 possono essere la media $\mu$ e la deviazione standard $\sigma$; per i padri e i figli la correlazione $\rho$ tra le due altezze. Un parametro è fisso, perché la popolazione è quella che è, ed è sconosciuto, perché non osserviamo l’intera popolazione.

Una **statistica** è una qualunque funzione del campione, cioè un numero che si calcola dalle variabili $X_1,\dots,X_n$ senza conoscere $F$. La media campionaria $\bar X_n$ è una statistica; lo sono anche il massimo del campione, la frazione di valori sopra una soglia, la mediana. La **mediana** del campione è il valore che sta a metà quando si mettono i dati in ordine crescente: metà dei dati sta sotto e metà sta sopra, ed è quindi il quantile al 50%, il p50. Se i dati sono in numero dispari, la mediana è il valore centrale; se sono in numero pari, è la media dei due valori centrali. Quando usiamo una statistica per avvicinarci a un parametro, la chiamiamo **stimatore** di quel parametro. Il punto decisivo è che uno stimatore, essendo una funzione di variabili aleatorie, è a sua volta una **variabile aleatoria**: prima di raccogliere i dati non sappiamo quanto varrà. Quando i dati sono raccolti, lo stimatore prende un valore numerico, che si chiama **stima**. Per distinguere la stima dal parametro si usa spesso un cappello: $\hat p$ si legge «p cappello» ed è la stima di $p$.

Mettiamo in fila i tre oggetti per il sondaggio. Il parametro è $p$, la frazione di sì in tutto il corso, fissa e sconosciuta. Lo stimatore è la media campionaria delle risposte, $\bar X_{34}=(X_1+\cdots+X_{34})/34$, cioè la frazione di sì tra 34 studenti scelti a caso: una variabile aleatoria, che può valere $0, 1/34, 2/34,\dots,1$. La stima è il valore che lo stimatore ha preso con le risposte che abbiamo davvero:

$$
\hat p=\bar x=\frac{26}{34}\approx0{,}765.
$$

La stessa terna compare in tutte le storie della settimana. Nella Settimana 5 il parametro era il $\lambda$ della distribuzione di Poisson, lo stimatore la media dei conteggi e la stima $\hat\lambda=0{,}61$. Per Pellegrini il parametro era la media $\mu$ della distribuzione di prezzi di case, da cui sarebbero venuti i prezzi «normali», lo stimatore era la media campionaria dei 26 anni (dal 1975 al 2000), la stima era quindi 116,4. Per Pearson e Lee il parametro è la correlazione $\rho$ tra l’altezza dei padri e quella dei figli nella popolazione inglese del tempo, lo stimatore è il _coefficiente di correlazione_ calcolato sul campione, che si indica con $r$ e che abbiamo imparato a calcolare dai dati nella [Settimana 7](../settimana_07/index.md#correlazione-dati), e la stima è $r=0{,}51$.

!!! example "Sosta di verifica"
    Nel campione di Pearson e Lee indica il parametro, lo stimatore e la stima.

    ??? esempio-svolto "Risposta"
        Il parametro è la correlazione $\rho$ tra l’altezza di un padre e quella di un figlio adulto nella popolazione delle famiglie inglesi di quegli anni: un numero fisso, che nessuno conosce. Lo stimatore è il coefficiente di correlazione $r$ calcolato su 1078 coppie scelte a caso, che è una variabile aleatoria. La stima è il valore 0,51 che quello stimatore ha preso con le coppie effettivamente misurate.

## Atto III — Quanto ci si può fidare di una stima {: #fiducia }

Abbiamo dato un nome a tutti i pezzi, e possiamo tornare alla domanda che la storia di Pellegrini ci ha lasciato: quanto ci si può fidare di una stima? Il punto di partenza è il fatto che abbiamo appena visto: lo stimatore è una variabile aleatoria, e la stima è soltanto uno dei valori che avrebbe potuto prendere.

Vediamolo nel sondaggio dell’[Atto II](#campione), quello in cui il docente chiese ai frequentanti se preferivano spostare la lezione dal martedì al mercoledì. Risposero 34 studenti, e contando le risposte come abbiamo detto ottenemmo 26 sì: la stima della frazione di sì in tutto il corso è quindi $\hat p=26/34\approx0{,}765$. Supponiamo ora che il docente avesse rifatto lo stesso sondaggio il giorno dopo, chiedendo ad altri 34 studenti del corso scelti a caso. Avrebbe ottenuto probabilmente un numero diverso da 0,765, come 0,71 o 0,82, e un terzo sondaggio avrebbe dato un altro numero ancora. Le stime ballano da un campione all’altro. Non ballano perché qualcuno ha sbagliato i conti, ma perché il campione è scelto a caso: con altri studenti cambiano le risposte, e con le risposte cambia la frazione di sì. Il numero 0,765 che abbiamo in mano è il valore che lo stimatore ha preso con questi 34 studenti; con altri 34 avrebbe preso un altro valore.

Fidarsi di una stima vuol dire allora sapere come ballano le stime, e ci interessano due cose. La prima è se ballano attorno al valore giusto, cioè se lo stimatore non sbaglia sistematicamente in una direzione: ci porterà agli stimatori corretti. La seconda è quanto ballano, cioè quanto si allontanano, tipicamente, dal valore vero. Per la media campionaria lo sappiamo dalla Settimana 8: la sua deviazione standard è $\sigma/\sqrt n$, dove $\sigma$ è la deviazione standard di una singola osservazione. Da questo numero ricaveremo gli intervalli di confidenza e, quando $\sigma$ non è nota, l'errore standard.

!!! example "Sosta di verifica"
    Se un altro gruppo di ricercatori, al posto di Pearson e Lee, nella storia dei genitori e figli dell’[Atto II](#campione), avesse misurato altre 1078 famiglie inglesi scelte a caso, avrebbe trovato ancora $r=0{,}51$? Perché?

    ??? esempio-svolto "Risposta"
        Molto probabilmente no. Lo stimatore $r$ è una variabile aleatoria, perché dipende dalle famiglie che il caso ha messo nel campione: un altro gruppo, con altre famiglie, avrebbe trovato un numero diverso, come 0,49 o 0,53. Anche la correlazione, come ogni stima, balla da un campione all’altro. Con 1078 famiglie, però, balla poco: nella seconda parte della settimana misureremo queste oscillazioni con il bootstrap, e vedremo che sono tipicamente di circa 0,02.

### Stimatori corretti e varianza campionaria {: #varianza-campionaria }

Che cosa vuol dire che uno stimatore è «buono»? La prima richiesta è che non sbagli sistematicamente: rifacendo il campionamento tante volte, le stime dovrebbero cadere in media proprio sul parametro, a volte sopra e a volte sotto, ma senza una preferenza. Tradotta in formule, questa richiesta diventa una definizione.

!!! important "Stimatore corretto"

    Uno stimatore $T$ di un parametro $\theta$ si dice **corretto**, o **non distorto**, se il suo valore atteso è il parametro:

    $$
    \mathbb{E}[T]=\theta.
    $$

    La lettera greca $\theta$ («theta») indica un parametro qualsiasi; nei nostri esempi è $p$, $\mu$, $\sigma^2$ o $\rho$.

Detta a parole, la definizione chiede una cosa sola. Lo stimatore è una variabile aleatoria: con ogni nuovo campione prende un valore diverso, a volte più grande del parametro e a volte più piccolo. Il suo valore atteso è il centro di massa dei valori che può prendere, cioè il valore attorno a cui si raccoglierebbero le stime se potessimo rifare il campionamento moltissime volte. Uno stimatore è corretto quando questo centro cade esattamente sul parametro: le singole stime sbagliano, ma non pendono né da una parte né dall’altra. Corretto, però, non vuol dire preciso, perché le stime possono restare sparse lontano dal centro: quanto siano sparse lo dice la deviazione standard dello stimatore.

La media campionaria è uno stimatore corretto della media, e lo sappiamo dalla Settimana 8: per la linearità del valore atteso, $\mathbb{E}[\bar X_n]=\frac1n\big(\mathbb{E}[X_1]+\cdots+\mathbb{E}[X_n]\big)=\frac1n\cdot n\mu=\mu$. Per il sondaggio, quindi, la frazione di sì è uno stimatore corretto di $p$.

Per la varianza la cosa è più delicata. La varianza della popolazione è la media dei quadrati degli scarti dalla media vera, $\sigma^2=\mathbb{E}[(X-\mu)^2]$. Viene spontaneo imitarla sul campione: si calcolano gli scarti di ogni valore dalla media del campione, si elevano al quadrato e se ne fa la media dividendo per $n$. Questo stimatore, però, sbaglia sistematicamente per difetto. Vediamolo nell’esempio più piccolo possibile, in cui possiamo scrivere tutti i casi.

Lanciamo due volte una moneta equilibrata e scriviamo 1 per testa e 0 per croce. La popolazione è la distribuzione di Bernoulli con $p=1/2$, che ha media $\mu=1/2$ e varianza $\sigma^2=p(1-p)=1/4$. Un campione di dimensione $n=2$ può essere uno dei quattro elenchi $(0,0)$, $(0,1)$, $(1,0)$, $(1,1)$, tutti con probabilità $1/4$. Per ciascuno calcoliamo la media del campione e la somma dei quadrati degli scarti da questa media. Per $(0,0)$ e $(1,1)$ i due valori coincidono con la loro media, quindi la somma dei quadrati degli scarti è 0. Per $(0,1)$ la media è $1/2$, gli scarti sono $-1/2$ e $+1/2$, e la somma dei loro quadrati è $1/4+1/4=1/2$; lo stesso vale per $(1,0)$. La tabella raccoglie i conti, con due modi di dividere la somma.

| Campione | Media del campione | Somma dei quadrati degli scarti | Diviso per $n=2$ | Diviso per $n-1=1$ |
|---|---|---|---|---|
| $(0,0)$ | 0 | 0 | 0 | 0 |
| $(0,1)$ | 1/2 | 1/2 | 1/4 | 1/2 |
| $(1,0)$ | 1/2 | 1/2 | 1/4 | 1/2 |
| $(1,1)$ | 1 | 0 | 0 | 0 |

Facciamo ora la media di ciascuna delle ultime due colonne, pesando ogni riga con la sua probabilità $1/4$. Nella colonna «Diviso per $n=2$» otteniamo $\frac14(0+\frac14+\frac14+0)=\frac18$, cioè la metà della varianza vera $1/4$. Nell’ultima colonna, «Diviso per $n-1=1$», otteniamo invece $\frac14(0+\frac12+\frac12+0)=\frac14$, cioè esattamente la varianza vera. Il primo stimatore è distorto, il secondo è corretto.

Perché dividere per $n$ sbaglia per difetto? Perché gli scarti sono misurati dalla media del campione e non dalla media vera. La media del campione sta, per costruzione, in mezzo ai dati: è il punto da cui i dati distano meno, nel senso della somma dei quadrati, come abbiamo visto nella [Settimana 7](../settimana_07/index.md#regressione). Quindi la somma dei quadrati degli scarti da $\bar x$ è sempre un po’ più piccola di quella che otterremmo con gli scarti da $\mu$. Nel caso $(0,0)$ si vede bene: la media del campione è 0 e sembra che non ci sia nessuna variabilità, mentre dalla media vera $1/2$ i due valori distano entrambi $1/2$. Dividere per un numero un po’ più piccolo, $n-1$ invece di $n$, compensa esattamente questa perdita. Si definisce quindi la **varianza campionaria** come

$$
S^2=\frac{1}{n-1}\sum_{i=1}^n\big(X_i-\bar X_n\big)^2,
$$

e la **deviazione standard campionaria** come la sua radice, $S=\sqrt{S^2}$. Per i valori osservati si scrivono le minuscole, $s^2$ e $s$. Attenzione a una possibile confusione: nelle Settimane 8 e 9 la lettera $S_n$, con il pedice, indicava la somma $X_1+\cdots+X_n$; qui $S$ senza pedice è la deviazione standard del campione, come in quasi tutti i testi. Vale in generale, per qualunque distribuzione con varianza finita, che $\mathbb{E}[S^2]=\sigma^2$: la varianza campionaria è uno stimatore corretto della varianza. La dimostrazione è nel riquadro qui sotto, e segue la stessa idea della tabella. Quando $n$ è grande, la differenza tra dividere per $n$ e per $n-1$ diventa trascurabile: con 1000 dati è uno 0,1%.

??? note "Approfondimento facoltativo — perché $\mathbb{E}[S^2]=\sigma^2$"
    Scriviamo ogni scarto dalla media del campione passando per la media vera: $X_i-\bar X_n=(X_i-\mu)-(\bar X_n-\mu)$. Elevando al quadrato e sommando su $i$ otteniamo tre pezzi:

    $$
    \sum_{i=1}^n(X_i-\bar X_n)^2=\sum_{i=1}^n(X_i-\mu)^2-2(\bar X_n-\mu)\sum_{i=1}^n(X_i-\mu)+n(\bar X_n-\mu)^2 .
    $$

    Nel pezzo centrale, $\sum_i(X_i-\mu)=n\bar X_n-n\mu=n(\bar X_n-\mu)$, perché la somma delle $X_i$ è $n$ volte la loro media. Il pezzo centrale vale quindi $-2n(\bar X_n-\mu)^2$, e sommato al terzo dà $-n(\bar X_n-\mu)^2$:

    $$
    \sum_{i=1}^n(X_i-\bar X_n)^2=\sum_{i=1}^n(X_i-\mu)^2-n(\bar X_n-\mu)^2 .
    $$

    È la forma precisa dell’osservazione fatta nel testo: la somma dei quadrati degli scarti da $\bar X_n$ è quella dalla media vera, meno una quantità che non è mai negativa. Prendiamo ora il valore atteso dei due membri. Ogni $\mathbb{E}[(X_i-\mu)^2]$ è la varianza $\sigma^2$, quindi il primo pezzo ha valore atteso $n\sigma^2$. Nel secondo, $\mathbb{E}[(\bar X_n-\mu)^2]$ è la varianza della media campionaria, che dalla Settimana 8 è $\sigma^2/n$; moltiplicata per $n$ dà $\sigma^2$. Quindi

    $$
    \mathbb{E}\Big[\sum_{i=1}^n(X_i-\bar X_n)^2\Big]=n\sigma^2-\sigma^2=(n-1)\,\sigma^2 ,
    $$

    e dividendo per $n-1$ si ottiene $\mathbb{E}[S^2]=\sigma^2$.

### L’intervallo di confidenza con σ nota {: #intervallo-sigma }

Torniamo al sondaggio e facciamo un passo indietro, al tipo di domanda che sappiamo già risolvere. Supponiamo di sapere che la vera deviazione standard di una risposta è $\sigma=0{,}4$. Quanti studenti avremmo dovuto interpellare perché la frazione di sì cadesse entro 0,05 dal valore vero $p$, cioè nell’intervallo $[p-0{,}05;\;p+0{,}05]$, con probabilità del 95%? È il problema delle 62 esecuzioni della Settimana 9, con altri numeri. Per il teorema del limite centrale $\bar X_n$ è approssimativamente normale con media $p$ e deviazione standard $\sigma/\sqrt n$, quindi standardizzando la doppia disuguaglianza $-0{,}05<\bar X_n-p<0{,}05$ otteniamo

$$
P\!\left(-\frac{0{,}05\sqrt n}{0{,}4}<\frac{\bar X_n-p}{0{,}4/\sqrt n}<\frac{0{,}05\sqrt n}{0{,}4}\right)=2\,\Phi\big(0{,}125\sqrt n\big)-1=0{,}95 .
$$

La variabile al centro è approssimativamente normale standard, e l’intervallo è simmetrico, per questo la probabilità vale $2\Phi(c)-1$. Deve quindi essere $\Phi(0{,}125\sqrt n)=0{,}975$, e dato che $z_{0{,}975}=\Phi^{-1}(0{,}975)=1{,}96$, abbiamo che $0{,}125\sqrt n=1{,}96$, da cui $\sqrt n=15{,}68$ e $n=245{,}9$: servono **246** studenti. <!--Con la formula della Settimana 9 il conto è lo stesso, $n\ge(1{,}96\cdot0{,}4/0{,}05)^2$.-->

Ora generalizziamo il ragionamento, e facciamo attenzione al punto in cui la domanda si capovolge. Chiamiamo $1-\alpha$ la probabilità che vogliamo, per esempio $1-\alpha=0{,}95$, cioè $\alpha=0{,}05$, e chiamiamo $z$ il valore della tabella per cui $\Phi(z)=1-\alpha/2$, cioè lasciamo fuori una probabilità $\alpha/2$ da ciascuna parte: per il 95% è $z=1{,}96$. Rifacciamo ora il conto di prima passo per passo, con le lettere al posto dei numeri: $\mu$ al posto di $p$, $\sigma$ al posto di 0,4, e una distanza $K$ ancora da scegliere al posto di 0,05. Vogliamo che la media campionaria cada entro la distanza $K$ dal valore vero con probabilità $1-\alpha$, cioè

$$
P\big(\mu-K<\bar X_n<\mu+K\big)=1-\alpha ,
$$

e ci chiediamo quanto debba valere $K$.

Il primo passo è sottrarre $\mu$ a tutti e tre i membri della doppia disuguaglianza. Al centro resta lo scarto tra la media campionaria e il valore vero:

$$
P\big(-K<\bar X_n-\mu<K\big)=1-\alpha .
$$

Il secondo passo è dividere i tre membri per la deviazione standard della media campionaria, $\sigma/\sqrt n$. È un numero positivo, quindi i versi delle disuguaglianze non cambiano:

$$
P\!\left(-\frac{K}{\sigma/\sqrt n}<\frac{\bar X_n-\mu}{\sigma/\sqrt n}<\frac{K}{\sigma/\sqrt n}\right)=1-\alpha .
$$

Al centro c’è ora la media campionaria standardizzata, che per il teorema del limite centrale è approssimativamente normale standard. Per non portarci dietro la frazione, chiamiamo $c$ il numero a destra, cioè $c=K\sqrt n/\sigma$; nel conto di prima era $0{,}125\sqrt n$. La probabilità che una normale standard cada tra $-c$ e $c$ è $\Phi(c)-\Phi(-c)$, e per la simmetria della campana $\Phi(-c)=1-\Phi(c)$, quindi la probabilità vale $2\Phi(c)-1$.

Il terzo passo è imporre che questa probabilità sia quella che vogliamo. Da $2\Phi(c)-1=1-\alpha$ segue $\Phi(c)=1-\alpha/2$, e il numero che ha questa proprietà è proprio il valore $z$ letto nella tabella. Quindi $c=z$, cioè

$$
\frac{K\sqrt n}{\sigma}=z ,
$$

e moltiplicando i due membri per $\sigma/\sqrt n$ troviamo la distanza cercata. Il risultato del ragionamento è dunque

$$
P\big(\mu-K<\bar X_n<\mu+K\big)=1-\alpha,\qquad\text{con}\quad K=z\,\frac{\sigma}{\sqrt n}.
$$

Controlliamo la formula con i numeri del sondaggio. Con $\sigma=0{,}4$, con $n=246$ studenti e con il livello del 95%, cioè $z=1{,}96$, otteniamo

$$
K=1{,}96\cdot\frac{0{,}4}{\sqrt{246}}=\frac{0{,}784}{15{,}68}\approx0{,}05 ,
$$

che è proprio la distanza da cui eravamo partiti. Prima conoscevamo la distanza, 0,05, e cercavamo il numero di studenti; ora conosciamo il numero di studenti e troviamo la distanza. È la stessa relazione, letta nei due versi.

Torniamo ora all’uguaglianza generale. Parla della media campionaria: la variabile aleatoria $\bar X_n$ cade entro la distanza $K$ dal valore fisso $\mu$ con probabilità $1-\alpha$. Ma «$\bar X_n$ dista da $\mu$ meno di $K$» è lo stesso evento di «$\mu$ dista da $\bar X_n$ meno di $K$»: la distanza tra due numeri non dipende da quale guardiamo per primo. Riscriviamo le due disuguaglianze spostando i termini. Da $\mu-K<\bar X_n$ segue $\mu<\bar X_n+K$; da $\bar X_n<\mu+K$ segue $\bar X_n-K<\mu$. Quindi

$$
P\big(\bar X_n-K<\mu<\bar X_n+K\big)=1-\alpha .
$$

L’intervallo $[\bar X_n-K;\;\bar X_n+K]$ si chiama **intervallo di confidenza** per $\mu$ al livello $1-\alpha$; il numero $1-\alpha$ si chiama **livello di confidenza**, il numero $z$ si chiama **valore critico** e il numero $\alpha$ è la probabilità che l’intervallo non contenga $\mu$. Con i valori osservati si scrive

$$
\bar x\pm z\,\frac{\sigma}{\sqrt n}.
$$

La stima $\bar x$ da sola si chiama **stima puntuale**, perché dà un punto; l’intervallo si chiama anche **stima intervallare**, perché dà un intervallo di valori plausibili insieme a un livello di fiducia. La figura mostra la stessa distanza $K$ letta nei due versi. In alto c’è la distribuzione di $\bar X_n$, centrata sul valore vero, con il 95% della probabilità tra $\mu-K$ e $\mu+K$. In basso ci sono cinque campioni diversi, ciascuno con il suo intervallo largo $K$ da ogni parte della propria media. Quando la media cade nella zona colorata, il suo intervallo contiene $\mu$; quando cade fuori, come nel quinto campione, $\mu$ resta fuori.

<figure markdown="0">
<svg viewBox="0 0 580 335" style="width:100%;max-width:560px;display:block;margin:auto;font-family:sans-serif;font-size:13px" role="img" aria-label="In alto, la densità normale della media campionaria, centrata sul valore vero mu, con l’area centrale del 95% colorata tra mu meno K e mu più K. In basso, cinque medie osservate in cinque campioni diversi, ciascuna con il suo intervallo largo K da ogni parte. Quattro intervalli, blu, attraversano la linea verticale di mu; uno, rosso, la cui media cade fuori dalla zona colorata, non la contiene.">
<text x="290.0" y="18.0" text-anchor="middle" fill="currentColor" font-weight="bold">La stessa distanza K, letta nei due versi</text>
<polygon points="172.6,150 172.6,137.1 175.8,135.8 179.1,134.4 182.3,132.9 185.5,131.3 188.7,129.7 192.0,127.9 195.2,126.0 198.4,124.1 201.6,122.0 204.9,119.9 208.1,117.6 211.3,115.3 214.5,112.9 217.8,110.5 221.0,108.0 224.2,105.4 227.4,102.8 230.7,100.2 233.9,97.5 237.1,94.9 240.3,92.3 243.6,89.6 246.8,87.1 250.0,84.5 253.2,82.1 256.5,79.7 259.7,77.4 262.9,75.2 266.1,73.2 269.4,71.3 272.6,69.5 275.8,67.9 279.0,66.5 282.3,65.2 285.5,64.2 288.7,63.3 291.9,62.7 295.2,62.2 298.4,62.0 301.6,62.0 304.8,62.2 308.1,62.7 311.3,63.3 314.5,64.2 317.7,65.2 321.0,66.5 324.2,67.9 327.4,69.5 330.6,71.3 333.9,73.2 337.1,75.2 340.3,77.4 343.5,79.7 346.8,82.1 350.0,84.5 353.2,87.1 356.4,89.6 359.7,92.3 362.9,94.9 366.1,97.5 369.3,100.2 372.6,102.8 375.8,105.4 379.0,108.0 382.2,110.5 385.5,112.9 388.7,115.3 391.9,117.6 395.1,119.9 398.4,122.0 401.6,124.1 404.8,126.0 408.0,127.9 411.3,129.7 414.5,131.3 417.7,132.9 420.9,134.4 424.2,135.8 427.4,137.1 427.4,150" fill="#4051b5" opacity="0.18"/>
<polyline points="40.0,150.0 43.3,150.0 46.5,150.0 49.8,149.9 53.1,149.9 56.4,149.9 59.6,149.9 62.9,149.9 66.2,149.9 69.4,149.8 72.7,149.8 76.0,149.8 79.2,149.7 82.5,149.7 85.8,149.6 89.1,149.5 92.3,149.5 95.6,149.4 98.9,149.3 102.1,149.1 105.4,149.0 108.7,148.8 111.9,148.7 115.2,148.5 118.5,148.2 121.8,148.0 125.0,147.7 128.3,147.3 131.6,146.9 134.8,146.5 138.1,146.0 141.4,145.5 144.7,144.9 147.9,144.3 151.2,143.6 154.5,142.8 157.7,142.0 161.0,141.1 164.3,140.1 167.5,139.0 170.8,137.8 174.1,136.5 177.4,135.2 180.6,133.7 183.9,132.1 187.2,130.5 190.4,128.7 193.7,126.9 197.0,124.9 200.3,122.9 203.5,120.8 206.8,118.5 210.1,116.2 213.3,113.8 216.6,111.4 219.9,108.8 223.1,106.3 226.4,103.6 229.7,101.0 233.0,98.3 236.2,95.6 239.5,92.9 242.8,90.3 246.0,87.7 249.3,85.1 252.6,82.6 255.8,80.1 259.1,77.8 262.4,75.6 265.7,73.5 268.9,71.5 272.2,69.7 275.5,68.0 278.7,66.6 282.0,65.3 285.3,64.2 288.6,63.4 291.8,62.7 295.1,62.3 298.4,62.0 301.6,62.0 304.9,62.3 308.2,62.7 311.4,63.4 314.7,64.2 318.0,65.3 321.3,66.6 324.5,68.0 327.8,69.7 331.1,71.5 334.3,73.5 337.6,75.6 340.9,77.8 344.2,80.1 347.4,82.6 350.7,85.1 354.0,87.7 357.2,90.3 360.5,92.9 363.8,95.6 367.0,98.3 370.3,101.0 373.6,103.6 376.9,106.3 380.1,108.8 383.4,111.4 386.7,113.8 389.9,116.2 393.2,118.5 396.5,120.8 399.7,122.9 403.0,124.9 406.3,126.9 409.6,128.7 412.8,130.5 416.1,132.1 419.4,133.7 422.6,135.2 425.9,136.5 429.2,137.8 432.5,139.0 435.7,140.1 439.0,141.1 442.3,142.0 445.5,142.8 448.8,143.6 452.1,144.3 455.3,144.9 458.6,145.5 461.9,146.0 465.2,146.5 468.4,146.9 471.7,147.3 475.0,147.7 478.2,148.0 481.5,148.2 484.8,148.5 488.1,148.7 491.3,148.8 494.6,149.0 497.9,149.1 501.1,149.3 504.4,149.4 507.7,149.5 510.9,149.5 514.2,149.6 517.5,149.7 520.8,149.7 524.0,149.8 527.3,149.8 530.6,149.8 533.8,149.9 537.1,149.9 540.4,149.9 543.6,149.9 546.9,149.9 550.2,149.9 553.5,150.0 556.7,150.0 560.0,150.0" fill="none" stroke="#4051b5" stroke-width="2"/>
<line x1="40.0" y1="150.0" x2="560.0" y2="150.0" stroke="currentColor" stroke-width="1"/>
<line x1="300.0" y1="54.0" x2="300.0" y2="295.0" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3"/>
<text x="300.0" y="50.0" text-anchor="middle" fill="currentColor" font-weight="bold">μ (fisso, ignoto)</text>
<line x1="172.6" y1="150.0" x2="172.6" y2="155.0" stroke="currentColor" stroke-width="1"/>
<text x="172.6" y="168.0" text-anchor="middle" fill="currentColor">μ − K</text>
<line x1="427.4" y1="150.0" x2="427.4" y2="155.0" stroke="currentColor" stroke-width="1"/>
<text x="427.4" y="168.0" text-anchor="middle" fill="currentColor">μ + K</text>
<text x="254.5" y="120.0" text-anchor="middle" fill="#4051b5" font-weight="bold">95%</text>
<text x="495.0" y="110.0" text-anchor="middle" fill="#4051b5">qui cade X̄ con</text>
<text x="495.0" y="125.0" text-anchor="middle" fill="#4051b5">probabilità 0,95</text>
<line x1="120.6" y1="188.0" x2="375.4" y2="188.0" stroke="#4051b5" stroke-width="3"/>
<circle cx="248.0" cy="188" r="4" fill="#4051b5"/>
<line x1="120.6" y1="183.0" x2="120.6" y2="193.0" stroke="#4051b5" stroke-width="2"/>
<line x1="375.4" y1="183.0" x2="375.4" y2="193.0" stroke="#4051b5" stroke-width="2"/>
<line x1="205.1" y1="212.0" x2="459.9" y2="212.0" stroke="#4051b5" stroke-width="3"/>
<circle cx="332.5" cy="212" r="4" fill="#4051b5"/>
<line x1="205.1" y1="207.0" x2="205.1" y2="217.0" stroke="#4051b5" stroke-width="2"/>
<line x1="459.9" y1="207.0" x2="459.9" y2="217.0" stroke="#4051b5" stroke-width="2"/>
<line x1="263.6" y1="236.0" x2="518.4" y2="236.0" stroke="#4051b5" stroke-width="3"/>
<circle cx="391.0" cy="236" r="4" fill="#4051b5"/>
<line x1="263.6" y1="231.0" x2="263.6" y2="241.0" stroke="#4051b5" stroke-width="2"/>
<line x1="518.4" y1="231.0" x2="518.4" y2="241.0" stroke="#4051b5" stroke-width="2"/>
<line x1="75.1" y1="260.0" x2="329.9" y2="260.0" stroke="#4051b5" stroke-width="3"/>
<circle cx="202.5" cy="260" r="4" fill="#4051b5"/>
<line x1="75.1" y1="255.0" x2="75.1" y2="265.0" stroke="#4051b5" stroke-width="2"/>
<line x1="329.9" y1="255.0" x2="329.9" y2="265.0" stroke="#4051b5" stroke-width="2"/>
<line x1="312.3" y1="284.0" x2="567.1" y2="284.0" stroke="#e03a3a" stroke-width="3"/>
<circle cx="439.8" cy="284" r="4" fill="#e03a3a"/>
<line x1="312.3" y1="279.0" x2="312.3" y2="289.0" stroke="#e03a3a" stroke-width="2"/>
<line x1="567.1" y1="279.0" x2="567.1" y2="289.0" stroke="#e03a3a" stroke-width="2"/>
<text x="42.0" y="192.0" text-anchor="start" fill="currentColor">campione 1</text>
<text x="42.0" y="288.0" text-anchor="start" fill="currentColor">campione 5</text>
<text x="439.8" y="274.0" text-anchor="middle" fill="#e03a3a">x̄ troppo lontana: μ resta fuori</text>
<text x="290.0" y="323.0" text-anchor="middle" fill="currentColor">ogni campione dà il suo intervallo x̄ ± K: contiene μ esattamente quando x̄ dista da μ meno di K</text>
</svg>
<figcaption>In alto: la media campionaria X̄ cade entro K dal valore vero μ con probabilità 0,95, con K = 1,96 σ/√n. In basso: lo stesso fatto letto al contrario. Ogni campione dà un intervallo x̄ ± K; contiene μ quando x̄ cade nella zona colorata, cioè nel 95% dei campioni.</figcaption>
</figure>

Nell’ultima formula conviene notare chi è aleatorio. Il valore vero $\mu$ è un numero fisso; aleatori sono gli estremi dell’intervallo, perché dipendono da $\bar X_n$. La frase «con probabilità 0,95» riguarda l’intervallo prima di aver raccolto i dati: su cento campioni, circa novantacinque daranno un intervallo che contiene $\mu$. Su questo punto torneremo con calma alla fine della settimana, perché è la fonte dell’errore più diffuso di tutta la statistica.

!!! example "Sosta di verifica"
    Il tempo di esecuzione di un programma ha deviazione standard nota $\sigma=2$ secondi. Su 62 esecuzioni la media è $\bar x=14{,}3$ secondi. Scrivi l’intervallo di confidenza al 95% per il tempo medio vero e quello al 99% (per il 99%, $z=2{,}576$). Quale dei due è più largo, e perché?

    ??? esempio-svolto "Risposta"
        La deviazione standard della media è $\sigma/\sqrt n=2/\sqrt{62}\approx0{,}254$. Al 95%: $K=1{,}96\cdot0{,}254\approx0{,}50$, quindi l’intervallo è $14{,}3\pm0{,}5$, cioè $[13{,}8;\;14{,}8]$; è proprio la precisione di mezzo secondo per cui, nella Settimana 9, avevamo scelto 62 esecuzioni. Al 99%: $K=2{,}576\cdot0{,}254\approx0{,}65$, quindi $[13{,}65;\;14{,}95]$. L’intervallo al 99% è più largo: per sbagliare più di rado, cioè per contenere $\mu$ in 99 campioni su cento invece che in 95, deve coprire più valori. Con gli stessi dati, più confidenza si paga "sacrificando" precisione.

### Quando σ non è nota: l’errore standard {: #errore-standard }

Riprendiamo la formula dell’intervallo di confidenza per la media $\mu$, al livello $1-\alpha$, che abbiamo ricavato nella [sezione precedente](#intervallo-sigma) supponendo nota la deviazione standard $\sigma$:

$$
\bar x\pm z\,\frac{\sigma}{\sqrt n}.
$$

Nella formula compare $\sigma$, la deviazione standard della popolazione, che quasi mai conosciamo. Nel sondaggio, per esempio, la deviazione standard di una risposta è $\sqrt{p(1-p)}$, e $p$ è proprio ciò che stiamo cercando. La cosa più naturale è sostituire $\sigma$ con la sua stima $s$, la deviazione standard campionaria che abbiamo imparato a calcolare [dividendo per $n-1$](#varianza-campionaria), e lasciare per ora il resto della formula com’è. L’intervallo diventa

$$
\bar x\pm z\,\frac{s}{\sqrt n}.
$$

Guardiamo prima il numero che $z$ moltiplica. Prima era la deviazione standard vera della media campionaria, $\sigma/\sqrt n$, cioè la misura di quanto ballano le stime da un campione all’altro; ora è una sua stima, $s/\sqrt n$, calcolata dai dati. Questo numero accompagna ogni stima seria, e ha un nome.

!!! important "Errore standard"

    L’**errore standard** è la stima della deviazione standard della media campionaria, $\sigma/\sqrt n$, che si ottiene mettendo al posto di $\sigma$ la deviazione standard campionaria $s$. Si calcola in due passi. Il primo passo è calcolare $s$ dai valori osservati $x_1,\dots,x_n$, dividendo per $n-1$:

    $$
    s=\sqrt{\frac{1}{n-1}\sum_{i=1}^n\big(x_i-\bar x\big)^2}.
    $$

    Il secondo passo è dividere $s$ per $\sqrt n$:

    $$
    \operatorname{SE}=\frac{s}{\sqrt n}.
    $$

    Si indica con $\operatorname{SE}$, dall’inglese *standard error*, e dice di quanto, tipicamente, la media campionaria cambia da un campione all’altro.

!!! warning "Nota bene"

    Con questo nome l’intervallo di confidenza, in breve, si scrive $\bar x\pm z\cdot\operatorname{SE}$. Vedremo però [più avanti](#t-student) che, se usiamo $\operatorname{SE}$ al posto di $\frac{\sigma}{\sqrt n}$, **il valore critico $z$ non è più quello della tabella della normale**.

Una precisazione sul nome. Ogni stimatore ha un suo errore standard, cioè una stima di quanto ballano le sue stime: ne ha uno la varianza campionaria, e ne ha uno la correlazione $r$ di Pearson e Lee. Per questi stimatori, però, non useremo formule: nella seconda parte della settimana li stimeremo con il bootstrap, e diremo sempre di quale stimatore si tratta. Quando nel corso diremo «errore standard» senza altre precisazioni, intenderemo sempre quello della media campionaria, e l’unica formula che useremo è $s/\sqrt n$.

La formula vale per la media campionaria di dati qualsiasi, come i tempi di esecuzione di un programma o le altezze dei figli misurati da Pearson e Lee, e vale anche per una proporzione come quella del sondaggio. Calcoliamolo dunque. Prima ci serve $s$, e lo otteniamo applicando alle 34 risposte osservate la formula della varianza campionaria, con il divisore $n-1$. I valori osservati sono 26 uni e 8 zeri, con media $\bar x=26/34\approx0{,}765$. Ogni uno ha scarto $1-0{,}765=0{,}235$ e ogni zero ha scarto $-0{,}765$, quindi

$$
s^2=\frac{26\cdot0{,}235^2+8\cdot0{,}765^2}{33}=\frac{1{,}436+4{,}682}{33}\approx0{,}185,\qquad s\approx0{,}431 .
$$

<!--Per dati fatti soltanto di zeri e di uni c’è una scorciatoia, che si verifica con lo stesso conto: $s^2=\frac{n}{n-1}\,\bar x(1-\bar x)=\frac{34}{33}\cdot0{,}765\cdot0{,}235\approx0{,}185$. Nei programmi conviene ricordare che la funzione `np.var` di NumPy divide per $n$, a meno che non le si chieda `ddof=1`, che vuol dire «togli un grado di libertà» e divide per $n-1$. Lo stesso vale per `np.std`, mentre la funzione `statistics.variance` della libreria standard di Python divide già per $n-1$. -->

Il numero 0,185 è il valore che lo stimatore $S^2$ ha preso con le nostre 34 risposte, cioè una stima della varianza di una singola risposta, e 0,431 è la stima della sua deviazione standard. L’errore standard vale quindi

$$
\operatorname{SE}=\frac{0{,}431}{\sqrt{34}}\approx0{,}074.
$$

È il numero che si scrive dopo il segno $\pm$ quando si riporta una stima in un articolo scientifico, in un benchmark o in un sondaggio. Per il sondaggio il risultato si riporta così: la frazione di studenti che preferiscono spostare la lezione è $0{,}76\pm0{,}074$.

Fermiamoci un momento sui due numeri che abbiamo usato, 0,431 e 0,074, perché qui è facile confondersi. La deviazione standard campionaria $s\approx0{,}431$ descrive i dati: dice quanto sono diverse tra loro le risposte degli studenti, ed è una stima della deviazione standard della popolazione, cioè della distribuzione di Bernoulli che descrive la risposta di un singolo studente. Se interpellassimo più studenti, $s$ non diventerebbe più piccola, perché le risposte resterebbero diverse tra loro quanto prima. L’errore standard $\operatorname{SE}\approx0{,}074$ descrive invece la stima: dice di quanto cambierebbe la frazione di sì se rifacessimo il sondaggio con altri 34 studenti scelti a caso. È circa $\sqrt{34}\approx5{,}8$ volte più piccolo di $s$, perché la **media** di 34 risposte oscilla molto meno di una risposta sola, e diventerebbe ancora più piccolo con più studenti. Il nome aiuta a ricordarlo: l’errore standard non misura quanto variano i dati, ma quanto è grande, di solito, l’errore che commettiamo usando la stima $\hat p$ al posto del parametro $p$.

Per rendere più piccolo l’errore standard servono più risposte, ma l’errore standard scende come $1/\sqrt n$, non come $1/n$. Per dimezzarlo bisogna quadruplicare il campione: 136 risposte invece di 34. Per dividerlo per dieci ne servono cento volte di più. È una tassa che si paga su ogni stima, e che conviene ricordare ogni volta che si decide quanti dati raccogliere: la precisione costa, e costa sempre più cara.

Proviamo l’errore standard sulle case di Pellegrini, anzi, sulle variazioni annue del prezzo, che per quanto visto nella figura delle tre serie sono più adatte a essere trattate come un campione. Per ogni anno dal 1976 al 2000 calcoliamo il **tasso di crescita annuo** dell’indice di Shiller, cioè di quanto, in percentuale, l’indice è cambiato rispetto all’anno prima. Per esempio, se l’indice passa da 100 a 102 il tasso di quell’anno è del 2%; se scende da 100 a 97 è del −3%. Otteniamo così 25 numeri, uno per anno, e sono questi i nostri dati. La loro media è 0,96%: in media, l’indice è cresciuto dello 0,96% all’anno. La loro deviazione standard campionaria, calcolata con la formula del riquadro, dividendo per $n-1=24$, è $s=3{,}54$ punti percentuali: dice quanto sono diversi tra loro i tassi dei singoli anni, cioè che un anno tipico si allontana dalla crescita media di qualche punto percentuale, in su o in giù. L’errore standard della crescita media è $3{,}54/\sqrt{25}\approx0{,}71$, quindi la crescita media della «storia» è $0{,}96\pm0{,}71$ punti percentuali all’anno. <!--Il valore di Zuckerman, 1,4%, calcolato con un indice diverso, sta entro un errore standard dal nostro: i due numeri non si contraddicono.--> Nei cinque anni dal 2001 al 2005 la crescita media è stata invece del 7,4% all’anno, a circa nove errori standard di distanza!

### Con s al posto di σ: la distribuzione t di Student {: #t-student }

Nell’intervallo $\bar x\pm z\cdot\operatorname{SE}$ resta da scegliere il valore critico $z$. Con $\sigma$ nota lo leggevamo nella tabella della normale standard, perché al centro della doppia disuguaglianza c’era la media campionaria standardizzata

$$
Z=\frac{\bar X_n-\mu}{\sigma/\sqrt n},
$$

che per il teorema del limite centrale è approssimativamente normale standard: da qui venivano il valore critico 1,96 per il 95% e la regola 68–95–99,7. Con $S$ al posto di $\sigma$, al centro c’è un’altra variabile aleatoria:

$$
T=\frac{\bar X_n-\mu}{S/\sqrt n}.
$$

La differenza sta nel denominatore. In $Z$ il denominatore $\sigma/\sqrt n$ è un numero fisso, e da un campione all’altro cambia soltanto il numeratore. In $T$ cambia anche il denominatore, perché $S$ è uno stimatore, cioè una variabile aleatoria, e le sue stime ballano come tutte le altre. $T$ è quindi una variabile aleatoria diversa da $Z$, e ha una distribuzione diversa: non è una normale standard. La sua distribuzione si chiama **distribuzione $t$ di Student**. Anche questa ha la forma di una campana simmetrica attorno a zero, ma è più larga della normale standard, cioè i valori lontani da zero sono più probabili. Il motivo si intuisce guardando il denominatore. Nei campioni in cui $s$ viene, per caso, più piccola di $\sigma$, si divide per un numero più piccolo, e $T$ viene più grande in valore assoluto: sono questi campioni ad allargare la campana.

La distribuzione $t$ non è una sola: ce n’è una per ogni dimensione del campione. Con pochi dati $s$ balla molto, e la campana è molto più larga della normale. Al crescere di $n$, $s$ si avvicina a $\sigma$, quindi $T$ si avvicina a $Z$, e la distribuzione $t$ si avvicina alla normale standard. Con un centinaio di dati o più le due distribuzioni sono praticamente uguali.

Che cosa cambia, in pratica? Cambia il valore critico. Il valore critico al 95% è la soglia che lascia fuori il 5% della distribuzione, metà a destra e metà a sinistra. Per la normale standard questa soglia è 1,96. La distribuzione $t$ è più larga, quindi la soglia che lascia fuori lo stesso 5% sta più lontano da zero: il valore critico è più grande di 1,96, e si legge nella tabella della distribuzione $t$ invece che in quella della normale. A parità di livello, dunque, con $s$ al posto di $\sigma$ l’intervallo viene più largo. Di quanto più largo dipende da $n$. Con pochi dati il valore critico è molto più grande di 1,96; l’eccesso rispetto a 1,96 diminuisce al crescere di $n$, e con un centinaio di dati o più non conta più. Se invece tenessimo 1,96 anche con pochi dati, l’intervallo verrebbe troppo stretto, e conterrebbe la media vera meno spesso del 95% delle volte.

Non studieremo la distribuzione $t$ e le sue tabelle. Ci basta ricordare che, con $s$ al posto di $\sigma$, la media standardizzata segue un’altra distribuzione, e quindi, a parità di livello, servono altri valori critici: più grandi di quelli della normale, tanto più quanto meno sono i dati. In particolare la regola 68–95–99,7 non vale più.

Vediamolo nel sondaggio. Con 34 risposte il valore critico della $t$ per il 95% è circa 2,03, quindi l’intervallo di confidenza al 95% per $p$ è

$$
0{,}765\pm2{,}03\cdot0{,}074=0{,}765\pm0{,}150,
$$

cioè circa $[0{,}61;\;0{,}92]$. Con 1,96 avremmo ottenuto $[0{,}62;\;0{,}91]$: con 34 dati la differenza tra i due valori critici sposta gli estremi di appena un centesimo. L’intervallo dice che la maggioranza degli studenti preferiva spostare la lezione, ed è una conclusione solida, perché anche il suo estremo inferiore resta sopra 0,5. Il numero preciso, invece, è molto incerto, e con 34 risposte non si può fare di meglio.

!!! example "Sosta di verifica"
    Misuri il tempo di esecuzione di un programma e calcoli l’intervallo $\bar x\pm1{,}96\cdot s/\sqrt n$. Lo fai una volta con 4 esecuzioni e una volta con 400. In quale dei due casi la procedura dà un intervallo che contiene il tempo medio vero in circa il 95% dei campioni, e perché?

    ??? esempio-svolto "Risposta"
        Con 400 esecuzioni. In entrambi i casi abbiamo messo $s$ al posto di $\sigma$, quindi il valore critico giusto viene dalla distribuzione $t$, non dalla normale. Con 400 esecuzioni $s$ è una stima precisa di $\sigma$, il valore critico della $t$ è praticamente 1,96, e il livello è quasi esattamente il 95%. Con 4 esecuzioni $s$ può venire, per caso, molto più piccola di $\sigma$: l’intervallo diventa troppo stretto e conterrebbe il valore vero in molto meno del 95% dei campioni. Per avere davvero il 95% con 4 dati bisognerebbe usare un valore critico molto più grande di 1,96, cioè un intervallo più largo.

### Le stime in informatica {: #stime-informatica }

Un informatico incontra stime e errori standard ogni giorno, spesso senza chiamarli così. Quando si misura la velocità di un programma ripetendo l’esecuzione 30 volte, il risultato onesto non è la media, ma la media con il suo errore standard: «3,20 ± 0,09 secondi». Senza l’errore standard non si può dire se la nuova versione, che ha media 3,05, è davvero più veloce o se la differenza è soltanto rumore. Quando un modello di apprendimento automatico ottiene un’accuratezza, per esempio, del 91% su un insieme di 500 esempi di prova, quella è una stima di una proporzione, cioè la media di 500 zeri e uni, in cui 1 vuol dire che il modello ha risposto bene. La deviazione standard campionaria nel caso in cui la proporzione di uni è proprio $0{,}91$ è circa 0,29, quindi l’errore standard è $0{,}29/\sqrt{500}\approx0{,}013$, cioè 1,3 punti percentuali: un secondo modello con il 92% non è necessariamente migliore. E quando un sistema di monitoraggio disegna una fascia «normale» attorno al tempo di risposta di un servizio, calcolata su una settimana di riferimento come media più o meno tre deviazioni standard, sta facendo il ragionamento di Pellegrini: usa stime calcolate su un periodo, che si suppone rappresentativo, per giudicare i dati nuovi. Le stesse due cautele valgono anche lì. La fascia è costruita con stime, non con i valori veri, e vale solo se i dati della settimana di riferimento e quelli di oggi vengono dalla stessa distribuzione.

Abbiamo così una prima cassetta degli attrezzi: la media campionaria per stimare una media, la varianza campionaria con $n-1$ per stimare una varianza, l’errore standard $s/\sqrt n$ per dire quanto è incerta la stima della media, e l’intervallo di confidenza per riassumere tutto in una frase con un livello di fiducia. Ci manca però qualcosa. L’errore standard della media ha una formula semplice, $s/\sqrt n$, perché la varianza di una media si calcola facilmente. Ma quanto è incerta la deviazione standard $s$ stessa, che, come abbiamo visto, cambia anch’essa da un campione all’altro? E la correlazione $r=0{,}51$ di Pearson e Lee, o la mediana di dodici tempi di risposta? Per queste statistiche le formule sono difficili, o valgono solo per dati normali, o non esistono affatto. È il problema della seconda lezione.


## Atto IV — Bradley Efron e l’eresia del computer {: #efron }

Settant’anni dopo Gosset, la statistica aveva costruito un edificio enorme di formule e di tabelle. Per ogni statistica importante qualcuno aveva ricavato, con molta matematica, come varia da un campione all’altro, quasi sempre supponendo che i dati fossero normali: la distribuzione $t$ per la media standardizzata con $s$, la distribuzione detta _chi quadrato_ per la varianza campionaria, formule approssimate per la correlazione. Chi aveva dati non normali, o una statistica fuori dall’elenco, come la mediana o un percentile, restava senza strumenti.

Bradley Efron, nato nel 1938 a Saint Paul, nel Minnesota, figlio di immigrati russi, insegnava statistica a Stanford, in California. Alla fine degli anni Settanta i computer dell’università erano ormai abbastanza veloci da ripetere un calcolo migliaia di volte in pochi minuti, e Efron si pose una domanda che allora suonava come un’eresia: perché affidarsi a formule ricavate da ipotesi che non si possono controllare, quando un computer può semplicemente rifare il campionamento? Nel 1979 pubblicò sulla rivista *The Annals of Statistics* l’articolo *Bootstrap methods: another look at the jackknife*.<!--, «Metodi bootstrap: un altro sguardo al coltellino», dove il coltellino era il nome di un metodo più vecchio. --> Tra i primi esempi dell’articolo c’è proprio una statistica per cui le formule erano scomode: la varianza della mediana di un campione.

L’idea si capisce pensando a una simulazione. Per vedere come varia una statistica da un campione all’altro, basterebbe estrarre tanti campioni dalla popolazione, calcolare la statistica su ciascuno e guardare come si distribuiscono i risultati: è ciò che Gosset fece a mano, con un mazzo di 3000 cartoncini, come racconta la [Lettura A](#gosset). Il guaio è che, nei problemi veri, la popolazione non è nota: è proprio ciò che vorremmo conoscere. Efron propose di estrarre i nuovi campioni non dalla popolazione, che non abbiamo, ma dal campione stesso. Se il campione è stato estratto a caso, somiglia alla popolazione da cui viene, e allora estrarre dal campione è un buon sostituto dell’estrarre dalla popolazione. Il nome viene dall’espressione inglese *to pull oneself up by one’s bootstraps*, «sollevarsi tirandosi per i lacci degli stivali», un’impresa impossibile, insomma: <!--che le storie attribuiscono al barone di Münchhausen:--> sembra che il campione debba dire di sé più di quanto contenga. Eppure funziona, e oggi il bootstrap è uno degli strumenti più usati della statistica e dell’informatica. Nel 2018 Efron ha ricevuto, proprio per il bootstrap, il primo International Prize in Statistics.

## Atto V — Il bootstrap {: #bootstrap }

Torniamo al sondaggio e alla domanda che avevamo lasciato in sospeso. La stima della varianza di una risposta è $s^2\approx0{,}185$. Se il sondaggio fosse rifatto da capo, con altri 34 studenti, avremmo un’altra $\bar x$ e quindi anche un’altra $s^2$. Prima di fidarci dunque del valore ottenuto per la varianza campionaria ci piacerebbe sapere quanto è _incerto_: qual è l’_errore standard della stima della varianza_? Per la media avevamo una formula; per la varianza è un po’ più complicato.

Conviene dire con precisione che cosa cerchiamo. Finora abbiamo incontrato l’[errore standard](#errore-standard) soltanto per la media campionaria, ma l’idea vale per qualunque statistica. Ogni statistica, come la varianza campionaria, la mediana, un percentile o il coefficiente di correlazione, è una variabile aleatoria: cambia da un campione all’altro, e ha quindi una sua deviazione standard. La stima di questa deviazione standard si chiama **errore standard** di quella statistica. Esistono dunque l’errore standard della media, che conosciamo già, l’errore standard della varianza campionaria, l’errore standard della mediana, e così via. Solo per il primo abbiamo una formula semplice, $s/\sqrt n$.

!!! important "Che cosa cerca il bootstrap"

    Abbiamo un campione $X_1,\dots,X_n$ di variabili i.i.d. con distribuzione $F$ sconosciuta, e una statistica $T$ calcolata dal campione, per esempio la varianza campionaria $S^2$ o la mediana. L’obiettivo del bootstrap è stimare l’**errore standard** di $T$, cioè la deviazione standard di $T$, senza conoscere $F$ e senza bisogno di una formula. 
    
Le simulazioni del bootstrap mostrano anche come si distribuisce $T$ da un campione all’altro, e più avanti ne ricaveremo un intervallo di confidenza, ma per ora conviene fissare in mente un obiettivo semplice: avere un'idea sul grado dell'incertezza di una determinata statistica $T$ così come ottenuta da un campione. 

### Il bootstrap parametrico {: #bootstrap-parametrico }

Se conoscessimo la popolazione, il problema sarebbe facile: si estraggono al computer molti campioni di dimensione $n$, si calcola la varianza di ciascuno, e la deviazione standard delle varianze ottenute è l’errore standard della varianza campionaria. Non serve nessuna formula. Il bootstrap prende questa idea e risolve l’unico problema rimasto, cioè che la popolazione non la conosciamo, sostituendola con la migliore approssimazione che di essa abbiamo. Ci sono due modi di farlo.

Il primo modo si chiama **bootstrap parametrico**. Se abbiamo un modello della popolazione con un parametro sconosciuto, usiamo la stima al posto del parametro e simuliamo. Per una statistica qualsiasi, calcolata su un campione di dimensione $n$, il procedimento ha cinque passi, che conviene leggere con calma.

1. Si costruisce la popolazione «finta»: il modello, con la stima ottenuta dal campione al posto del parametro sconosciuto.
2. Si estrae dalla popolazione finta un nuovo campione della **stessa dimensione $n$** del campione osservato, come se rifacessimo la raccolta dei dati.
3. Si calcola su questo nuovo campione la statistica che interessa e si mette da parte il risultato.
4. Si ripetono il secondo e il terzo passo molte volte, $B$ volte, per esempio $B=10\,000$, così che alla fine abbiamo $B$ valori della statistica.
5. Si calcola la deviazione standard di questi $B$ valori: è _l’errore standard della statistica_.

Torniamo al sondaggio. Il modello è la distribuzione di Bernoulli e la stima del parametro è $\hat p=26/34\approx0{,}765$, che coincide con la media campionaria. La domanda che si fa il bootstrap è: come calcolare l’errore standard della varianza campionaria? Seguiamo i cinque passi. La popolazione finta del primo passo è una variabile bernoulliana con parametro $0{,}765$. Nel secondo passo estraiamo da questa variabile 34 risposte, perché 34 sono gli studenti che hanno risposto al sondaggio vero: se avessero risposto in 50, estrarremmo 50 risposte. Nel terzo passo calcoliamo la varianza campionaria di queste 34 risposte e la mettiamo da parte. Nel quarto passo ripetiamo il secondo e il terzo 10 000 volte, così che alla fine abbiamo 10 000 varianze campionarie. La loro media è circa 0,18. Nel quinto passo calcoliamo la loro deviazione standard, che viene circa 0,04: è _l’errore standard della varianza campionaria_. Il risultato dunque si riporta con il suo errore standard: la varianza delle risposte è $0{,}185\pm0{,}04$.

!!! warning "Nota bene"

    Il risultato è $0{,}185\pm0{,}04$ e non $0{,}18\pm0{,}04$: la stima della varianza resta quella calcolata sul campione originale. La media delle varianze bootstrap, che si chiamano **repliche**, non la sostituisce, perché le repliche non contengono informazione nuova rispetto al campione. <!--Che venga 0,18 non vuol dire che $S^2$ sia distorto: 0,18 è la varianza della popolazione finta, $\hat p(1-\hat p)=0{,}765\cdot0{,}235\approx0{,}18$, e $S^2$ in media la centra, come deve fare uno stimatore corretto.-->

La varianza campionaria indica quanto variano le preferenze dei singoli studenti attorno alla media campionaria (che è $\bar x=0{,}765$); l’errore standard della varianza indica quanto è incerta la nostra stima **della varianza**. La varianza campionaria e il suo errore standard sono due cose diverse, e confonderle è un errore frequente: la prima riguarda gli studenti, la seconda riguarda il nostro sondaggio.

### Il bootstrap di Efron: il campione al posto della popolazione {: #bootstrap-efron }

Il bootstrap parametrico ha bisogno di un modello. Efron fa un passo in più: non serve nemmeno il modello, perché si può estrarre direttamente dai dati. Data la lista dei valori osservati $x_1,\dots,x_n$, consideriamo la distribuzione che dà probabilità $1/n$ a ciascuno di essi; se un valore compare due volte nella lista, riceve probabilità $2/n$. Si chiama **distribuzione empirica** del campione, si indica con $\hat F$, ed è la stima più semplice di $F$ che si possa fare: la popolazione «somiglia» al campione. Estrarre $n$ valori indipendenti da $\hat F$ vuol dire estrarre $n$ volte un valore a caso dalla lista dei dati, **rimettendolo ogni volta nella lista**. La nuova lista si chiama **campione bootstrap**; la statistica calcolata su un campione bootstrap si chiama **replica bootstrap**.

Il procedimento ha gli stessi passi del bootstrap parametrico, con una sola differenza: la popolazione finta del primo passo non è un modello con un parametro stimato, ma la distribuzione empirica, e quindi nel secondo passo si estrae dalla lista dei dati. È questo il bootstrap che useremo: da qui in poi, quando diciamo semplicemente _**bootstrap**_, senza aggettivi, intendiamo il bootstrap di Efron, come fanno quasi tutti i libri e i programmi di statistica. L’altro lo chiameremo sempre per esteso, _bootstrap parametrico_. Si parte dalla lista dei dati, $x_1,\dots,x_n$. Si estrae dalla lista, con reinserimento, un campione bootstrap di $n$ valori. Si calcola su di esso la statistica che interessa, la replica. Si ripete molte volte, $B$ volte, per esempio $B=10\,000$. La deviazione standard delle $B$ repliche è l’**errore standard bootstrap** della statistica.

!!! important "Il calcolo dell’errore standard bootstrap"

    Le $B$ repliche sono $B$ numeri, e l’errore standard bootstrap è la loro deviazione standard campionaria. Si calcola esattamente come abbiamo calcolato $s$ nella sezione sull’[errore standard](#errore-standard), con una sola differenza: al posto dei dati $x_1,\dots,x_n$ ci sono le repliche. Indichiamo le repliche con $t^*_1,\dots,t^*_B$. L’asterisco ricorda che ciascuna è stata calcolata su un campione bootstrap e non sul campione vero. Il calcolo ha tre passi.

    Il primo passo è la **media delle repliche**, che si indica con $\bar t^*$:

    $$
    \bar t^*=\frac{1}{B}\sum_{b=1}^{B}t^*_b .
    $$

    Questa media non è una stima migliore di quella calcolata sul campione vero, e non la sostituisce. Serve soltanto come centro rispetto a cui misurare quanto sono sparse le repliche.

    Il secondo passo è la varianza campionaria delle repliche. Per ogni replica si calcola la distanza dalla media delle repliche e la si eleva al quadrato; poi si sommano i $B$ quadrati e si divide per $B-1$, come nella varianza campionaria dei dati:

    $$
    \frac{1}{B-1}\sum_{b=1}^{B}\big(t^*_b-\bar t^*\big)^2 .
    $$

    Il terzo passo è la radice quadrata della varianza delle repliche, che è l’errore standard bootstrap:

    $$
    \operatorname{SE}_{\text{boot}}=\sqrt{\frac{1}{B-1}\sum_{b=1}^{B}\big(t^*_b-\bar t^*\big)^2}.
    $$

    Dividere per $B-1$ o per $B$ non cambia quasi nulla: con $B=10\,000$ i due risultati differiscono di meno di un decimillesimo del loro valore.

Lo schema a continuazione mette i due mondi uno sopra l’altro: in alto ciò che vorremmo fare e non possiamo, estrarre nuovi campioni dalla popolazione; in basso ciò che facciamo davvero.

<figure markdown="0">
<svg viewBox="0 0 580 300" style="width:100%;max-width:560px;display:block;margin:auto;font-family:sans-serif;font-size:13px" role="img" aria-label="Schema a due righe. Riga in alto, il mondo vero: la popolazione F, sconosciuta, genera un campione di n valori, da cui si calcola la stima. Riga in basso, il mondo del bootstrap: il campione stesso, con probabilità uno su n per ogni valore, fa da popolazione e genera molti campioni bootstrap di n valori estratti con reinserimento; da ciascuno si calcola una replica della stima, e la dispersione delle repliche misura l’incertezza della stima.">
<defs><marker id="s10-fb" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="currentColor"/></marker></defs>
<text x="20.0" y="30.0" text-anchor="start" fill="currentColor" font-weight="bold">Il mondo vero</text>
<rect x="10" y="45" width="130" height="55" rx="8" fill="#8a4fbf" fill-opacity="0.85"/>
<text x="75.0" y="70.5" text-anchor="middle" fill="#fff" font-weight="bold">popolazione F</text>
<text x="75.0" y="86.5" text-anchor="middle" fill="#fff">sconosciuta</text>
<rect x="225" y="45" width="130" height="55" rx="8" fill="#4051b5" fill-opacity="0.85"/>
<text x="290.0" y="70.5" text-anchor="middle" fill="#fff" font-weight="bold">il campione</text>
<text x="290.0" y="86.5" text-anchor="middle" fill="#fff">x₁, …, xₙ</text>
<rect x="440" y="45" width="130" height="55" rx="8" fill="#2e9e5b" fill-opacity="0.85"/>
<text x="505.0" y="70.5" text-anchor="middle" fill="#fff" font-weight="bold">la stima</text>
<text x="505.0" y="86.5" text-anchor="middle" fill="#fff">per esempio s o r</text>
<line x1="140" y1="72" x2="223" y2="72" stroke="currentColor" stroke-width="1.6" marker-end="url(#s10-fb)"/>
<text x="181.5" y="65.0" text-anchor="middle" fill="currentColor">n estrazioni</text>
<line x1="355" y1="72" x2="438" y2="72" stroke="currentColor" stroke-width="1.6" marker-end="url(#s10-fb)"/>
<text x="396.5" y="65.0" text-anchor="middle" fill="currentColor">calcolo</text>
<text x="20.0" y="150.0" text-anchor="start" fill="currentColor" font-weight="bold">Il mondo del bootstrap</text>
<rect x="10" y="165" width="130" height="55" rx="8" fill="#4051b5" fill-opacity="0.85"/>
<text x="75.0" y="190.5" text-anchor="middle" fill="#fff" font-weight="bold">il campione</text>
<text x="75.0" y="206.5" text-anchor="middle" fill="#fff">ogni xᵢ con prob. 1/n</text>
<rect x="225" y="160" width="130" height="28" rx="6" fill="#e07a1f" fill-opacity="0.8"/>
<text x="290.0" y="179.0" text-anchor="middle" fill="#fff" font-size="12">campione bootstrap 1</text>
<rect x="440" y="160" width="130" height="28" rx="6" fill="#2e9e5b" fill-opacity="0.65"/>
<text x="505.0" y="179.0" text-anchor="middle" fill="#fff">replica 1</text>
<line x1="140" y1="192" x2="223" y2="174" stroke="currentColor" stroke-width="1.6" marker-end="url(#s10-fb)"/>
<line x1="355" y1="174" x2="438" y2="174" stroke="currentColor" stroke-width="1.6" marker-end="url(#s10-fb)"/>
<rect x="225" y="195" width="130" height="28" rx="6" fill="#e07a1f" fill-opacity="0.8"/>
<text x="290.0" y="214.0" text-anchor="middle" fill="#fff" font-size="12">campione bootstrap 2</text>
<rect x="440" y="195" width="130" height="28" rx="6" fill="#2e9e5b" fill-opacity="0.65"/>
<text x="505.0" y="214.0" text-anchor="middle" fill="#fff">replica 2</text>
<line x1="140" y1="192" x2="223" y2="209" stroke="currentColor" stroke-width="1.6" marker-end="url(#s10-fb)"/>
<line x1="355" y1="209" x2="438" y2="209" stroke="currentColor" stroke-width="1.6" marker-end="url(#s10-fb)"/>
<rect x="225" y="230" width="130" height="28" rx="6" fill="#e07a1f" fill-opacity="0.8"/>
<text x="290.0" y="249.0" text-anchor="middle" fill="#fff" font-size="12">campione bootstrap B</text>
<rect x="440" y="230" width="130" height="28" rx="6" fill="#2e9e5b" fill-opacity="0.65"/>
<text x="505.0" y="249.0" text-anchor="middle" fill="#fff">replica B</text>
<line x1="140" y1="192" x2="223" y2="244" stroke="currentColor" stroke-width="1.6" marker-end="url(#s10-fb)"/>
<line x1="355" y1="244" x2="438" y2="244" stroke="currentColor" stroke-width="1.6" marker-end="url(#s10-fb)"/>
<text x="290.0" y="276.0" text-anchor="middle" fill="currentColor">n estrazioni con reinserimento</text>
<text x="505.0" y="276.0" text-anchor="middle" fill="currentColor">dispersione = incertezza</text>
<line x1="290.0" y1="100.0" x2="290.0" y2="150.0" stroke="currentColor" stroke-width="1" stroke-dasharray="4,3" opacity="0.6"/>
<text x="298.0" y="128.0" text-anchor="start" fill="currentColor">il campione prende il posto di F</text>
</svg>
<figcaption>Il bootstrap in uno schema. In alto, ciò che vorremmo fare e non possiamo: estrarre nuovi campioni dalla popolazione. In basso, ciò che facciamo: estrarre campioni bootstrap dal campione, con reinserimento, e guardare come cambia la stima da un campione bootstrap all’altro.</figcaption>
</figure>

Due dettagli meritano una spiegazione. Perché con reinserimento? Perché senza reinserimento estrarremmo $n$ valori da una lista di $n$ valori, cioè ritroveremmo sempre gli stessi dati in un altro ordine, e la statistica non cambierebbe mai. Con il reinserimento, invece, in ogni campione bootstrap alcuni dati compaiono due o tre volte e altri non compaiono affatto: con $n=12$ la probabilità che un certo dato della lista non sia mai estratto è $(11/12)^{12}\approx0{,}35$, quindi in media un terzo dei dati resta fuori da ogni campione bootstrap. È proprio questa variazione a imitare la variazione tra un campione e l’altro. Perché un campione bootstrap della stessa dimensione $n$? Perché l’incertezza di una statistica dipende da $n$, come l’errore standard della media dipende da $\sqrt n$: con campioni bootstrap più piccoli misureremmo l’incertezza di un campione più piccolo del nostro.

Nel sondaggio succede una cosa curiosa. I dati sono 26 uni e 8 zeri, quindi un campione bootstrap estrae 34 volte un valore che è 1 con probabilità $26/34$ e 0 altrimenti. Ma è esattamente il bootstrap parametrico con $\hat p=26/34$. Per dati fatti di zeri e di uni i due bootstrap coincidono. Per dati con molti valori diversi, come i tempi di risposta, il bootstrap di Efron non ha bisogno di sapere da quale famiglia di distribuzioni vengano i dati, ed è questo che lo rende così utile.

!!! warning "Nota bene: i valori ripetuti"

    Quando nella lista dei dati un valore compare più volte, la distribuzione empirica si può costruire in due modi. Il primo modo è dare probabilità $1/n$ a ciascuna delle $n$ posizioni della lista ed estrarre una posizione a caso. Il secondo modo è prendere l’insieme dei valori distinti e dare a ciascuno la sua frequenza relativa: un valore che compare $k$ volte riceve probabilità $k/n$. I due modi danno la stessa distribuzione, perché nel primo un valore che occupa $k$ posizioni viene estratto proprio con probabilità $k/n$. Nel sondaggio la lista ha 34 posizioni ma due soli valori, e la distribuzione empirica dà $26/34$ all’uno e $8/34$ allo zero.

    Bisogna però fare attenzione a due cose. La prima: sui valori distinti la distribuzione non è uniforme. Dare probabilità $1/2$ all’uno e $1/2$ allo zero vorrebbe dire buttare via le frequenze, cioè proprio l’informazione che il campione contiene. La seconda: il calcolo di prima, $(1-1/n)^n$, è la probabilità che resti fuori una certa *posizione* della lista. Un valore che compare $k$ volte resta fuori da un campione bootstrap con probabilità $(1-k/n)^n$, che è più piccola. Prima di andare avanti è un buon esercizio capire da dove vengono queste espressioni.  

#### Esplora: il ricampionamento, una replica alla volta {: #widget-bootstrap }

Nel widget qui sotto la statistica è la media, oppure la mediana. Cominciare dalla media può sembrare strano: il bootstrap serve quando non abbiamo una formula per l’errore standard, e per la media la formula c’è, $s/\sqrt n$. Lo facciamo per due motivi. Il primo è un controllo: dove la formula esiste possiamo verificare che il bootstrap dia quasi lo stesso risultato, e questo ci dà fiducia quando la formula manca. Il secondo è che la formula dà soltanto l’errore standard. Per passare da lì a un intervallo di confidenza con il valore critico 1,96 bisogna supporre che la media campionaria sia quasi normale, e con pochi dati asimmetrici, come queste latenze, non lo è. Per la mediana, invece, non abbiamo una formula semplice nemmeno per l’errore standard.

Il seguente widget lavora su dodici latenze di un servizio web, in millisecondi, inventate per l’esempio: 38, 41, 43, 45, 46, 49, 52, 55, 58, 63, 71 e 139. Il pulsante «Un campione bootstrap» estrae dodici valori con reinserimento: i valori estratti si colorano, con un numero quando sono usciti più di una volta, e quelli non estratti rimangono sbiaditi. La replica, cioè in questo caso la media o la mediana del campione bootstrap, si aggiunge all’istogramma, che viene automaticamente riscalato per entrare nella figura. Gli altri pulsanti aggiungono cento o mille repliche alla volta. La linea arancione è il valore calcolato sul campione originale; le due linee blu tratteggiate sono i percentili 2,5% e 97,5% delle repliche, che tra poco useremo per costruire un intervallo.

<div class="s10-box" id="s10-boot">
  <label>Statistica: <select id="s10-boot-stat">
    <option value="media">media</option>
    <option value="mediana">mediana</option>
  </select></label>
  <button type="button" id="s10-boot-1">Un campione bootstrap</button>
  <button type="button" id="s10-boot-100">Altri 100</button>
  <button type="button" id="s10-boot-1000">Altri 1000</button>
  <button type="button" id="s10-boot-0">Azzera</button>
  <div class="s10-chips" id="s10-boot-chips"></div>
  <svg class="s10-svg" id="s10-boot-svg" viewBox="0 0 560 250" role="img" aria-label="Istogramma verde delle repliche bootstrap della statistica scelta, calcolate sui campioni bootstrap delle dodici latenze. Una linea arancione segna il valore della statistica sul campione originale; due linee blu tratteggiate segnano i percentili 2,5 e 97,5 delle repliche."></svg>
  <div class="s10-out" id="s10-boot-out"></div>
</div>
<script>
document.addEventListener('DOMContentLoaded', function () {
  var DATI = [38, 41, 43, 45, 46, 49, 52, 55, 58, 63, 71, 139];
  var n = DATI.length, NS = 'http://www.w3.org/2000/svg';
  var sel = document.getElementById('s10-boot-stat');
  var svg = document.getElementById('s10-boot-svg');
  var chips = document.getElementById('s10-boot-chips');
  var out = document.getElementById('s10-boot-out');
  var rep = [], ultimo = null, r = rng(1979);
  function rng(a) {
    return function () {
      a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function it(x, d) { return x.toFixed(d).replace('.', ','); }
  function stat(v) {
    if (sel.value === 'media') { var s = 0; for (var i = 0; i < v.length; i++) s += v[i]; return s / v.length; }
    var w = v.slice().sort(function (a, b) { return a - b; });
    return (w[n / 2 - 1] + w[n / 2]) / 2;
  }
  function campioneBoot() {
    var c = new Array(n).fill(0), v = [];
    for (var i = 0; i < n; i++) { var k = Math.floor(r() * n); c[k]++; v.push(DATI[k]); }
    rep.push(stat(v)); ultimo = c;
  }
  function quantile(w, q) {
    var h = q * (w.length - 1), lo = Math.floor(h), hi = Math.ceil(h);
    return w[lo] + (h - lo) * (w[hi] - w[lo]);
  }
  function el(tag, attrs, txt) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (txt != null) e.textContent = txt;
    svg.appendChild(e); return e;
  }
  function render() {
    chips.innerHTML = '';
    DATI.forEach(function (x, i) {
      var d = document.createElement('span');
      d.className = 's10-chip' + (ultimo ? (ultimo[i] > 0 ? ' s10-preso' : ' s10-escluso') : '');
      d.textContent = x;
      if (ultimo && ultimo[i] > 1) { var s = document.createElement('sup'); s.textContent = '×' + ultimo[i]; d.appendChild(s); }
      chips.appendChild(d);
    });
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var media = sel.value === 'media', lo = media ? 35 : 38, hi = media ? 105 : 75, w = media ? 2 : 1;
    var x0 = 30, x1 = 545, y0 = 205, y1 = 25, nb = Math.round((hi - lo) / w), bins = new Array(nb).fill(0);
    function X(v) { return x0 + (v - lo) / (hi - lo) * (x1 - x0); }
    rep.forEach(function (v) { var k = Math.floor((v - lo) / w); if (k >= 0 && k < nb) bins[k]++; });
    var m = Math.max.apply(null, bins.concat([1]));
    for (var k = 0; k < nb; k++) {
      if (!bins[k]) continue;
      var hgt = bins[k] / m * (y0 - y1);
      el('rect', { x: X(lo + k * w) + 0.5, y: y0 - hgt, width: X(lo + w) - X(lo) - 1, height: hgt, fill: '#2e9e5b', 'fill-opacity': 0.6 });
    }
    el('line', { x1: x0, y1: y0, x2: x1, y2: y0, stroke: 'currentColor' });
    for (var t = lo; t <= hi; t += (media ? 10 : 5)) {
      el('line', { x1: X(t), y1: y0, x2: X(t), y2: y0 + 5, stroke: 'currentColor' });
      el('text', { x: X(t), y: y0 + 18, 'text-anchor': 'middle', fill: 'currentColor' }, t);
    }
    el('text', { x: (x0 + x1) / 2, y: y0 + 38, 'text-anchor': 'middle', fill: 'currentColor' },
      (media ? 'media' : 'mediana') + ' del campione bootstrap (ms)');
    var oss = stat(DATI);
    el('line', { x1: X(oss), y1: y0, x2: X(oss), y2: y1 - 5, stroke: '#e07a1f', 'stroke-width': 2.2 });
    var txt = 'Valore sul campione originale: <b>' + it(oss, 1) + ' ms</b>. Repliche finora: <b>' + rep.length + '</b>.';
    if (ultimo) {
      var fuori = ultimo.filter(function (c) { return c === 0; }).length;
      txt += ' Nell’ultimo campione bootstrap ' + fuori + ' dei 12 valori non sono stati estratti; la replica vale ' + it(rep[rep.length - 1], 1) + ' ms.';
    }
    if (rep.length >= 100) {
      var s = rep.slice().sort(function (a, b) { return a - b; }), mm = 0, vv = 0;
      s.forEach(function (v) { mm += v; }); mm /= s.length;
      s.forEach(function (v) { vv += (v - mm) * (v - mm); }); vv /= (s.length - 1);
      var a = quantile(s, 0.025), b = quantile(s, 0.975);
      [a, b].forEach(function (q) { el('line', { x1: X(q), y1: y0, x2: X(q), y2: y1, stroke: '#4051b5', 'stroke-width': 1.6, 'stroke-dasharray': '5,3' }); });
      txt += ' Errore standard bootstrap: <b class="s10-blu">' + it(Math.sqrt(vv), 1) + ' ms</b>; intervallo al 95% con i percentili: <b class="s10-blu">[' + it(a, 1) + '; ' + it(b, 1) + '] ms</b>.';
    }
    out.innerHTML = txt;
  }
  function aggiungi(k) { for (var i = 0; i < k; i++) campioneBoot(); render(); }
  document.getElementById('s10-boot-1').addEventListener('click', function () { aggiungi(1); this.blur(); });
  document.getElementById('s10-boot-100').addEventListener('click', function () { aggiungi(100); this.blur(); });
  document.getElementById('s10-boot-1000').addEventListener('click', function () { aggiungi(1000); this.blur(); });
  document.getElementById('s10-boot-0').addEventListener('click', function () { rep = []; ultimo = null; render(); this.blur(); });
  sel.addEventListener('change', function () { rep = []; ultimo = null; r = rng(1979); aggiungi(1000); });
  aggiungi(1000);
});
</script>

Prova prima con un campione bootstrap alla volta, guardando quali valori escono, poi aggiungi qualche migliaio di repliche. Con la media l’istogramma è un po’ asimmetrico, con una coda verso destra: dipende da quante volte il valore 139 entra nel campione bootstrap. Zero volte succede in circa un campione bootstrap su tre, una volta in circa quattro su dieci, due o più volte negli altri, e ogni volta in più sposta la media di circa sette millisecondi. Con la mediana l’istogramma è più stretto e fatto di pochi valori, perché la mediana di dodici numeri è sempre la media di due valori centrali del campione bootstrap: il valore 139, da solo, non la sposta quasi.

### L’intervallo di confidenza con i percentili {: #percentile }

!!! note "Ricordiamo: quantili, mediana e percentili"

    Nella [Settimana 6](../settimana_06/index.md#quantili) abbiamo chiamato **quantile** di una distribuzione, a un certo livello, la soglia che lascia sotto di sé quella frazione dei valori: il p99 dei tempi di risposta, per esempio, è il quantile al livello 0,99, cioè al 99%. Lo stesso si può fare con una lista di numeri. Si mettono i numeri in ordine crescente, e il quantile al livello 0,99 è il valore sotto cui sta il 99% della lista; allo stesso modo per gli altri livelli. La [mediana](#stima) che abbiamo visto nell’Atto II è il quantile al 50%. Quando il livello si scrive in percentuale, il quantile si chiama anche **percentile**: il percentile 2,5% è il quantile al livello 0,025. In questa sezione la lista di numeri sarà quella delle $B$ repliche bootstrap.

Le repliche bootstrap non servono soltanto a calcolare un errore standard. Il loro istogramma mostra come varierebbe la statistica da un campione all’altro, e da un istogramma si può leggere direttamente un intervallo: basta tagliare il 2,5% delle repliche più piccole e il 2,5% delle più grandi. Ordiniamo le $B$ repliche dalla più piccola alla più grande. Il **percentile** al livello 2,5% è il valore sotto cui sta il 2,5% delle repliche; per $B=10\,000$ è circa la duecentocinquantesima replica dell’elenco ordinato. Il percentile al livello 97,5% è il valore sotto cui sta il 97,5% delle repliche, circa la novemilasettecentocinquantesima. L’intervallo tra i due percentili si chiama **intervallo di confidenza bootstrap al 95% con il metodo dei percentili**.

Riassumiamo la procedura completa in prosa, perché è la procedura che all’esame si chiede di saper descrivere. Si parte da un campione di $n$ osservazioni di una metrica, per esempio dodici tempi di risposta, e da una statistica che vogliamo stimare, per esempio il tempo medio. Si calcola la statistica sul campione: è la stima. Poi si ripete $B$ volte, con $B$ dell’ordine delle migliaia, questa operazione: si estrae dal campione, con reinserimento, un campione bootstrap di $n$ osservazioni e si calcola la statistica sul campione bootstrap, conservando il risultato. Si ordinano le $B$ repliche e si prendono i valori ai livelli 2,5% e 97,5%: sono gli estremi dell’intervallo al 95%. La deviazione standard delle repliche è l’errore standard bootstrap. Non serve nessuna formula, nessuna tabella, nessuna ipotesi sulla forma della distribuzione: servono un campione i.i.d., un computer e un ciclo `for`.

Applichiamola alle dodici latenze, un numero alla volta. La statistica è la media, e la stima si calcola sul campione vero: i dodici tempi sommati fanno 700 ms, quindi

$$
\bar x=\frac{700}{12}\approx58{,}3\ \text{ms}.
$$

Ora il bootstrap, con $B=10\,000$ repliche della media. La deviazione standard delle repliche, cioè l’errore standard bootstrap, è circa 7,5 ms. Il percentile 2,5% delle repliche è circa 47 ms e il percentile 97,5% è circa 75 ms: l’intervallo al 95% con i percentili è quindi $[47;\;75]$ ms.

Per la media abbiamo anche la formula, e possiamo fare un confronto. La deviazione standard campionaria delle dodici latenze è $s\approx27{,}1$ ms, e l’[errore standard](#errore-standard) della media è

$$
\operatorname{SE}=\frac{s}{\sqrt n}=\frac{27{,}1}{\sqrt{12}}\approx7{,}8\ \text{ms}.
$$

I due errori standard, 7,5 ms con il bootstrap e 7,8 ms con la formula, stimano la stessa cosa e sono quasi uguali. La piccola differenza nasce dalla deviazione standard da cui si parte. La formula parte da $s\approx27{,}1$ ms, che si calcola dividendo per $n-1=11$, perché le dodici latenze sono un campione. Il bootstrap invece estrae dalla distribuzione empirica, che dà probabilità $1/12$ a ciascuna latenza. Questa distribuzione la conosciamo per intero, quindi la sua deviazione standard non va stimata: si calcola con la definizione, dividendo per 12, e viene 26,0 ms. La media di dodici estrazioni ha allora deviazione standard

$$
\frac{26{,}0}{\sqrt{12}}\approx7{,}5\ \text{ms},
$$

ed è il valore che ritroviamo calcolando la deviazione standard campionaria delle $B$ repliche.

Con la formula, e con il valore critico 1,96, l’intervallo è

$$
58{,}3\pm1{,}96\cdot7{,}8\approx58{,}3\pm15{,}3,
$$

cioè circa $[43;\;74]$ ms. A voler essere precisi, con $s$ al posto di $\sigma$ e dodici dati soltanto il valore critico andrebbe preso dalla [distribuzione $t$](#t-student): sarebbe circa 2,20, e l’intervallo verrebbe un po’ più largo. Ma sarebbe comunque simmetrico attorno alla media, e per il confronto che ci interessa non cambia nulla.

Guardiamo infatti quanto distano gli estremi dalla media, 58,3 ms. L’intervallo con la formula è simmetrico per costruzione: 15,3 ms a sinistra e 15,3 ms a destra. L’intervallo bootstrap invece si allunga verso destra: l’estremo sinistro, 47 ms, sta a circa 11 ms dalla media, l’estremo destro, 75 ms, a più di 16. Il motivo è il valore 139. Quando non entra nel campione bootstrap, la replica della media vale di solito intorno a 51 ms; quando entra due volte sale intorno a 66 ms, e quando entra tre volte intorno a 73 ms. Le repliche della media hanno quindi davvero una coda a destra. Con soli dodici dati il teorema del limite centrale non ha avuto il tempo di rendere la media normale, e il bootstrap se ne accorge da solo.

Per la mediana, che sul campione vero è 50,5 ms, siamo invece nel caso in cui il bootstrap serve davvero: non abbiamo una formula semplice né per l’errore standard né per l’intervallo. La procedura però è identica, basta calcolare su ogni campione bootstrap la mediana invece della media. L’errore standard bootstrap è circa 4,5 ms, e l’intervallo al 95% con i percentili è circa $[44;\;60{,}5]$ ms.

### Laboratorio: il bootstrap del sondaggio e delle latenze {: #lab-bootstrap }

Il secondo script fa due cose. Nella prima parte applica al sondaggio i due bootstrap, il parametrico e quello di Efron, con 10 000 repliche ciascuno, e stampa l’errore standard e l’intervallo al 95% con i percentili, prima per la media e poi per la varianza campionaria: è la risposta completa alla domanda da cui siamo partiti, cioè quanto è incerta la nostra stima della varianza. Nella seconda parte calcola, sulle dodici latenze, l’errore standard bootstrap e l’intervallo con i percentili della media e della mediana, e per confronto l’intervallo costruito con l’errore standard e 1,96.

<div class="psi-exec" markdown="1">
```python
import numpy as np

rng = np.random.default_rng(1979)
B = 10_000                                  # numero di repliche

# 1. Il sondaggio: 26 sì (1) e 8 no (0) su 34 risposte.
risposte = np.array([1] * 26 + [0] * 8)
n = len(risposte)
p_hat = risposte.mean()

# Bootstrap parametrico: si simula il modello (bernoulliano) con il
# parametro stimato al posto di quello vero.
param = rng.binomial(1, p_hat, size=(B, n))
# Bootstrap di Efron: si ricampionano le 34 risposte osservate, con
# reinserimento. Ogni riga è un campione "rifatto" di 34 risposte.
indici = rng.integers(0, n, size=(B, n))
efron = risposte[indici]

print(f"sondaggio: p stimata = {p_hat:.3f}, "
      f"S^2 = {risposte.var(ddof=1):.3f}")
for nome, repliche in [("parametrico", param), ("Efron", efron)]:
    medie = repliche.mean(axis=1)               # una media per riga
    varianze = repliche.var(axis=1, ddof=1)     # una varianza per riga
    for stat, valori in [("media", medie), ("S^2", varianze)]:
        basso, alto = np.percentile(valori, [2.5, 97.5])
        print(f"{nome:12s} {stat:6s} SE = {valori.std(ddof=1):.3f}  "
              f"IC 95% percentile: [{basso:.3f}; {alto:.3f}]")

# 2. Dodici latenze di un'API, in millisecondi (dati inventati).
latenze = np.array([38, 41, 43, 45, 46, 49, 52, 55, 58, 63, 71, 139])
n = len(latenze)
indici = rng.integers(0, n, size=(B, n))
campioni_boot = latenze[indici]
print(f"\nlatenze: media {latenze.mean():.1f} ms, "
      f"mediana {np.median(latenze):.1f} ms")
for nome, funzione in [("media", np.mean), ("mediana", np.median)]:
    repliche = funzione(campioni_boot, axis=1)
    basso, alto = np.percentile(repliche, [2.5, 97.5])
    print(f"{nome:8s} SE bootstrap = {repliche.std(ddof=1):5.1f} ms  "
          f"IC 95% percentile: [{basso:.1f}; {alto:.1f}] ms")

# Per confronto, l'intervallo con l'errore standard e 1,96.
se = latenze.std(ddof=1) / np.sqrt(n)
print(f"media ± 1,96 SE: [{latenze.mean() - 1.96 * se:.1f}; "
      f"{latenze.mean() + 1.96 * se:.1f}] ms")
```
</div>

Il bootstrap parametrico e quello di Efron danno gli stessi numeri, come previsto: per dati fatti di zeri e di uni il bootstrap di Efron e quello parametrico sono lo stesso procedimento. L’errore standard bootstrap della media, 0,073, è quasi uguale all’errore standard $s/\sqrt n=0{,}074$: la piccola differenza ha lo stesso motivo visto per le latenze, perché la distribuzione empirica delle 34 risposte ha deviazione standard 0,424, mentre la formula parte da $s\approx0{,}431$; l’errore standard della varianza, 0,039, è il «$\pm\,0{,}04$» che non avremmo saputo calcolare con una formula semplice; l’intervallo per $p$, da 0,62 a 0,91, è quasi uguale a quello con 1,96 errori standard.

L’intervallo per la varianza va invece da 0,083 a 0,243, e non è simmetrico attorno a $s^2=0{,}185$: si allunga verso sinistra. Il motivo è che la varianza di una variabile bernoulliana, $p(1-p)$, non può superare 0,25, il valore che prende quando $p=1/2$: a destra c’è poco spazio. L’intervallo con 1,96 errori standard, $0{,}185\pm1{,}96\cdot0{,}039$, non lo sa, e arriva fino a 0,26, un valore impossibile.

Nella seconda parte si vede l’asimmetria dell’intervallo bootstrap della media, e l’intervallo della mediana, più stretto. Prova a sostituire 139 con 60: l’asimmetria sparisce e i due intervalli della media diventano quasi uguali.

!!! example "Sosta di verifica"
    Un collega propone di «migliorare» il bootstrap delle dodici latenze estraendo i campioni bootstrap senza reinserimento, «così non si ripetono i valori». Che cosa otterrebbe? E se estraesse con reinserimento campioni bootstrap di 100 valori invece che di 12?

    ??? esempio-svolto "Risposta"
        Senza reinserimento ogni campione bootstrap di 12 valori conterrebbe tutti e soli i 12 dati, in un ordine diverso: la media e la mediana sarebbero sempre 58,3 e 50,5 ms, l’istogramma sarebbe una sola barra e l’errore standard bootstrap verrebbe zero. Le ripetizioni sono proprio ciò che imita la differenza tra un campione e l’altro. Con campioni bootstrap di 100 valori, invece, il bootstrap misurerebbe l’incertezza della media di 100 latenze, non di 12: l’errore standard verrebbe circa $\sqrt{12/100}\approx0{,}35$ volte quello giusto, e l’intervallo sarebbe illusoriamente stretto. I campioni bootstrap devono avere la stessa dimensione del campione.

## Atto VI — Il fondo troppo perfetto: il bootstrap su dati veri {: #madoff }

Nel 1999 a Boston un analista finanziario, Harry Markopolos, ricevette dal suo capo un compito che sembrava semplice: capire come faceva un finanziere di New York, Bernard Madoff, a ottenere guadagni così regolari, e copiarne la strategia. Madoff era uno degli uomini più stimati di Wall Street, ex presidente del Nasdaq, una delle borse americane, e gestiva i soldi di migliaia di clienti: banche, fondi, enti di beneficenza, privati. Molti fondi raccoglievano denaro e lo affidavano a lui; il più grande si chiamava Fairfield Sentry. Madoff prometteva circa l’1% al mese, quasi senza mai perdere, e dichiarava una strategia precisa: comprare le azioni delle cento maggiori aziende americane, quelle dell’indice S&P 100, e proteggersi con contratti che tagliavano le perdite grandi in cambio di una parte dei guadagni grandi. Un portafoglio così deve salire e scendere insieme al mercato, con oscillazioni smussate in alto e in basso, ma non sparite.

Markopolos fece i conti e trovò che i guadagni dichiarati da Madoff erano impossibili. Dal 2000 lo segnalò ripetutamente all’autorità americana che vigila sulla borsa, e nel 2005 le inviò un documento intitolato *The world’s largest hedge fund is a fraud*, «Il più grande fondo speculativo del mondo è una truffa», con 29 campanelli d’allarme. Nessuno intervenne. Nell’autunno del 2008 la crisi finanziaria spinse molti clienti a chiedere indietro i propri soldi tutti insieme, e i soldi non c’erano. Nel dicembre 2008 Madoff confessò: non aveva mai investito nulla, e pagava i vecchi clienti con i soldi dei nuovi. Era la più grande truffa finanziaria mai scoperta: secondo le stime più citate, circa 65 miliardi di dollari di guadagni dichiarati e mai esistiti.

Rifacciamo una parte dei conti di Markopolos con i dati che oggi sono pubblici. Come per il S&P 500 nell’[Atto II](#campione-iid), il rendimento di un mese è la variazione percentuale da un mese al successivo: per un cliente del fondo, dice di quanto è cresciuto o diminuito, in percentuale, il denaro che aveva investito. I dati sono i rendimenti mensili di Fairfield Sentry, da dicembre 1990 a ottobre 2008, pubblicati da due ricercatori, Carole Bernard e Phelim Boyle, nel 2009, e quelli dell’indice S&P 100 negli stessi 215 mesi. La figura li mette sullo stesso grafico, con la fascia che va dalla media del mercato meno una sua deviazione standard alla media più una deviazione standard.

<figure markdown="0">
<svg viewBox="0 0 580 310" style="width:100%;max-width:560px;display:block;margin:auto;font-family:sans-serif;font-size:13px" role="img" aria-label="Rendimenti mensili dal dicembre 1990 all’ottobre 2008. In grigio l’indice S&amp;P 100, che oscilla tra meno 15 e più 11 per cento e esce spesso dalla fascia colorata di una deviazione standard attorno alla sua media. In blu il fondo Fairfield Sentry, quasi una linea piatta poco sopra lo zero, che non esce mai dalla fascia.">
<text x="290.0" y="18.0" text-anchor="middle" fill="currentColor" font-weight="bold">Il fondo e il mercato, mese per mese (215 mesi)</text>
<rect x="45" y="110.1" width="520" height="61.8" fill="#e07a1f" opacity="0.15"/>
<line x1="45.0" y1="145.4" x2="565.0" y2="145.4" stroke="currentColor" stroke-width="0.8" stroke-dasharray="3,3" opacity="0.6"/>
<polyline points="45.0,134.2 47.4,109.4 49.9,95.7 52.3,130.1 54.7,145.4 57.1,115.3 59.6,178.9 62.0,110.4 64.4,138.7 66.9,163.9 69.3,137.3 71.7,177.3 74.2,76.0 76.6,155.6 79.0,136.4 81.4,159.2 83.9,122.6 86.3,142.9 88.7,158.6 91.2,122.6 93.6,166.6 96.0,145.6 98.5,148.4 100.9,126.1 103.3,138.2 105.7,136.4 108.2,134.4 110.6,133.5 113.0,158.2 115.5,126.8 117.9,146.9 120.3,149.5 122.8,120.9 125.2,156.7 127.6,134.2 130.0,149.6 132.5,139.1 134.9,117.9 137.3,165.0 139.8,181.4 142.2,140.5 144.6,130.0 147.1,168.8 149.5,119.1 151.9,124.2 154.3,161.0 156.8,129.0 159.2,172.6 161.6,133.0 164.1,132.0 166.5,113.5 168.9,122.9 171.4,117.5 173.8,116.0 176.2,130.1 178.6,121.8 181.1,151.3 183.5,110.3 185.9,145.7 188.4,117.3 190.8,134.6 193.2,115.6 195.7,136.9 198.1,139.4 200.5,135.7 202.9,127.4 205.4,143.8 207.8,180.5 210.2,129.8 212.7,108.2 215.1,124.6 217.5,89.0 220.0,158.8 222.4,93.0 224.8,148.5 227.2,175.2 229.7,97.5 232.1,107.4 234.5,115.0 237.0,87.3 239.4,193.2 241.8,107.8 244.3,177.6 246.7,108.1 249.1,144.1 251.5,131.4 254.0,93.9 256.4,106.2 258.8,135.0 261.3,155.6 263.7,110.3 266.1,150.2 268.6,251.2 271.0,111.1 273.4,80.6 275.8,90.9 278.3,111.6 280.7,101.5 283.1,170.5 285.6,112.2 288.0,112.7 290.4,163.7 292.9,94.7 295.3,167.4 297.7,135.9 300.1,166.3 302.6,97.1 305.0,123.4 307.4,92.1 309.9,180.8 312.3,160.5 314.7,70.0 317.1,175.5 319.6,163.9 322.0,118.0 324.4,152.4 326.9,103.8 329.3,205.0 331.7,154.0 334.2,197.4 336.6,156.7 339.0,114.9 341.4,221.3 343.9,201.2 346.3,79.1 348.7,144.6 351.2,161.5 353.6,156.8 356.0,197.8 358.5,201.3 360.9,129.9 363.3,91.4 365.7,146.1 368.2,158.9 370.6,159.5 373.0,125.4 375.5,202.8 377.9,149.8 380.3,199.2 382.8,191.9 385.2,142.4 387.6,230.1 390.0,66.8 392.5,100.8 394.9,197.3 397.3,165.4 399.8,157.6 402.2,138.9 404.6,83.6 407.1,117.7 409.5,134.6 411.9,132.2 414.3,139.5 416.8,152.4 419.2,114.1 421.6,144.3 424.1,103.4 426.5,132.8 428.9,140.0 431.4,162.8 433.8,159.0 436.2,139.7 438.6,133.8 441.1,166.7 443.5,144.0 445.9,150.7 448.4,137.6 450.8,122.8 453.2,122.1 455.7,158.6 458.1,133.1 460.5,161.4 462.9,157.2 465.4,129.9 467.8,153.7 470.2,126.5 472.7,156.0 475.1,142.1 477.5,158.3 480.0,122.1 482.4,151.2 484.8,134.2 487.2,142.9 489.7,136.8 492.1,135.4 494.5,163.4 497.0,147.5 499.4,133.9 501.8,129.0 504.3,123.6 506.7,121.3 509.1,135.1 511.5,133.3 514.0,138.4 516.4,170.6 518.8,138.4 521.3,111.0 523.7,122.1 526.1,155.5 528.6,163.4 531.0,132.8 533.4,116.8 535.8,135.3 538.3,178.0 540.7,152.1 543.1,190.7 545.6,178.8 548.0,145.4 550.4,113.0 552.9,147.5 555.3,211.6 557.7,141.9 560.1,136.8 562.6,203.8 565.0,251.7" fill="none" stroke="currentColor" stroke-width="1" opacity="0.55"/>
<polyline points="45.0,125.2 47.4,123.5 49.9,135.2 52.3,141.6 54.7,135.8 57.1,132.2 59.6,143.2 62.0,131.0 64.4,138.1 66.9,140.1 69.3,125.4 71.7,145.4 74.2,134.1 76.6,142.4 79.0,125.6 81.4,138.6 83.9,125.1 86.3,147.4 88.7,136.5 91.2,146.1 93.6,139.2 96.0,143.0 98.5,135.7 100.9,135.6 103.3,135.5 105.7,146.1 108.2,131.9 110.6,132.4 113.0,145.5 115.5,133.4 117.9,139.7 120.3,145.3 122.8,133.0 125.2,143.4 127.6,133.0 130.0,144.0 132.5,142.6 134.9,130.1 137.3,148.6 139.8,134.9 142.2,132.7 144.6,142.2 147.1,143.8 149.5,133.0 151.9,142.9 154.3,140.0 156.8,132.2 159.2,150.1 161.6,141.1 164.1,139.2 166.5,140.4 168.9,139.7 171.4,133.6 173.8,133.4 176.2,142.3 178.6,138.0 181.1,147.2 183.5,133.6 185.9,134.3 188.4,142.2 190.8,137.9 193.2,135.1 195.7,140.6 198.1,137.0 200.5,141.3 202.9,135.7 205.4,144.3 207.8,131.9 210.2,144.0 212.7,137.0 215.1,137.9 217.5,134.4 220.0,142.4 222.4,128.1 224.8,140.5 227.2,139.6 229.7,137.4 232.1,141.3 234.5,136.1 237.0,140.5 239.4,143.4 241.8,128.5 244.3,141.9 246.7,134.6 249.1,142.8 251.5,139.2 254.0,136.5 256.4,133.2 258.8,142.8 261.3,133.1 263.7,136.5 266.1,139.9 268.6,143.9 271.0,138.3 273.4,131.9 275.8,139.7 278.3,143.5 280.7,130.9 283.1,144.6 285.6,129.3 288.0,143.3 290.4,134.9 292.9,133.0 295.3,142.8 297.7,139.1 300.1,140.6 302.6,137.8 305.0,134.2 307.4,143.1 309.9,129.8 312.3,144.5 314.7,132.5 317.1,143.5 319.6,136.0 322.0,140.1 324.4,141.2 326.9,136.2 329.3,144.1 331.7,139.2 334.2,140.9 336.6,142.8 339.0,129.8 341.4,144.8 343.9,137.6 346.3,136.2 348.7,143.5 351.2,144.2 353.6,142.7 356.0,138.6 358.5,140.6 360.9,136.5 363.3,137.1 365.7,144.6 368.2,145.7 370.6,141.6 373.0,142.6 375.5,137.5 377.9,130.5 380.3,144.0 382.8,121.5 385.2,146.4 387.6,145.0 390.0,140.6 392.5,144.8 394.9,145.4 397.3,148.0 399.8,145.8 402.2,131.9 404.6,145.2 407.1,138.9 409.5,138.7 411.9,135.4 414.3,144.3 416.8,139.2 419.2,136.2 421.6,146.4 424.1,143.6 426.5,139.0 428.9,142.2 431.4,145.5 433.8,142.7 436.2,141.1 438.6,136.6 441.1,145.3 443.5,136.2 445.9,142.1 448.4,145.2 450.8,139.7 453.2,143.7 455.7,141.7 458.1,142.7 460.5,139.2 462.9,144.4 465.4,140.8 467.8,142.1 470.2,144.5 472.7,144.3 475.1,138.9 477.5,133.7 480.0,140.0 482.4,141.5 484.8,140.3 487.2,144.0 489.7,135.9 492.1,138.6 494.5,140.3 497.0,141.7 499.4,137.7 501.8,139.8 504.3,140.5 506.7,142.4 509.1,139.2 511.5,139.2 514.0,143.3 516.4,146.2 518.8,133.5 521.3,138.3 523.7,139.5 526.1,143.0 528.6,144.2 531.0,143.2 533.4,138.4 535.8,142.1 538.3,137.9 540.7,143.8 543.1,140.8 545.6,145.0 548.0,144.1 550.4,138.7 552.9,139.5 555.3,145.9 557.7,140.2 560.1,140.3 562.6,141.8 565.0,145.9" fill="none" stroke="#4051b5" stroke-width="1.8"/>
<line x1="45.0" y1="262.0" x2="565.0" y2="262.0" stroke="currentColor" stroke-width="1"/>
<line x1="45.0" y1="262.0" x2="45.0" y2="58.0" stroke="currentColor" stroke-width="1"/>
<line x1="40.0" y1="254.7" x2="45.0" y2="254.7" stroke="currentColor" stroke-width="1"/>
<text x="37.0" y="258.7" text-anchor="end" fill="currentColor">−15%</text>
<line x1="40.0" y1="218.3" x2="45.0" y2="218.3" stroke="currentColor" stroke-width="1"/>
<text x="37.0" y="222.3" text-anchor="end" fill="currentColor">−10%</text>
<line x1="40.0" y1="181.9" x2="45.0" y2="181.9" stroke="currentColor" stroke-width="1"/>
<text x="37.0" y="185.9" text-anchor="end" fill="currentColor">−5%</text>
<line x1="40.0" y1="145.4" x2="45.0" y2="145.4" stroke="currentColor" stroke-width="1"/>
<text x="37.0" y="149.4" text-anchor="end" fill="currentColor">0%</text>
<line x1="40.0" y1="109.0" x2="45.0" y2="109.0" stroke="currentColor" stroke-width="1"/>
<text x="37.0" y="113.0" text-anchor="end" fill="currentColor">5%</text>
<line x1="40.0" y1="72.6" x2="45.0" y2="72.6" stroke="currentColor" stroke-width="1"/>
<text x="37.0" y="76.6" text-anchor="end" fill="currentColor">10%</text>
<line x1="76.6" y1="262.0" x2="76.6" y2="267.0" stroke="currentColor" stroke-width="1"/>
<text x="76.6" y="280.0" text-anchor="middle" fill="currentColor">1992</text>
<line x1="193.2" y1="262.0" x2="193.2" y2="267.0" stroke="currentColor" stroke-width="1"/>
<text x="193.2" y="280.0" text-anchor="middle" fill="currentColor">1996</text>
<line x1="309.9" y1="262.0" x2="309.9" y2="267.0" stroke="currentColor" stroke-width="1"/>
<text x="309.9" y="280.0" text-anchor="middle" fill="currentColor">2000</text>
<line x1="426.5" y1="262.0" x2="426.5" y2="267.0" stroke="currentColor" stroke-width="1"/>
<text x="426.5" y="280.0" text-anchor="middle" fill="currentColor">2004</text>
<line x1="543.1" y1="262.0" x2="543.1" y2="267.0" stroke="currentColor" stroke-width="1"/>
<text x="543.1" y="280.0" text-anchor="middle" fill="currentColor">2008</text>
<line x1="45.0" y1="38.0" x2="65.0" y2="38.0" stroke="#4051b5" stroke-width="2.5"/>
<text x="70.0" y="42.0" text-anchor="start" fill="#4051b5" font-weight="bold">fondo: 0 uscite su 215</text>
<line x1="240.0" y1="38.0" x2="260.0" y2="38.0" stroke="currentColor" stroke-width="1.5" opacity="0.6"/>
<text x="265.0" y="42.0" text-anchor="start" fill="currentColor">S&amp;P 100: 55 uscite</text>
<rect x="405" y="32" width="18" height="12" fill="#e07a1f" opacity="0.3"/>
<text x="428.0" y="42.0" text-anchor="start" fill="#e07a1f">media ± 1 s del mercato</text>
</svg>
<figcaption>Rendimenti mensili del fondo Fairfield Sentry (blu) e dell’indice S&amp;P 100 (grigio), dicembre 1990–ottobre 2008. La fascia è la media del mercato ± una sua deviazione standard (4,24%). Il mercato ne esce 55 volte, il fondo mai. Fonti: Bernard e Boyle (2009), Yahoo Finance.</figcaption>
</figure>

Prima di tutto, possiamo trattare i 215 mesi come un campione? Per il mercato la risposta è sì, con buona approssimazione, per la ragione vista con le tre serie: i rendimenti mensili non hanno andamento né stagioni, e la correlazione tra un mese e il successivo è praticamente zero. Per il fondo vale lo stesso, almeno in prima battuta. Possiamo quindi stimare e confrontare. Il fondo ha un rendimento medio dello 0,84% al mese e una deviazione standard campionaria dello 0,71%; il mercato ha media 0,61% e deviazione standard 4,24%, sei volte tanto. Il fondo ha 16 mesi negativi su 215, il mercato 85. Il mercato esce dalla propria fascia di una deviazione standard in 55 mesi su 215; il fondo, che dichiara di possedere le azioni del mercato, non ne esce mai.

Leggiamo l’ultimo fatto con la probabilità. Se i rendimenti del fondo si comportassero come quelli del mercato, ogni mese cadrebbero dentro la fascia con una probabilità che possiamo stimare con la frequenza osservata sul mercato stesso, $160/215\approx0{,}744$. Se i mesi sono indipendenti, la probabilità di cadere dentro la fascia tutti i 215 mesi è il prodotto delle probabilità, $0{,}744^{215}\approx3\cdot10^{-28}$: un numero così piccolo da non avere alcun senso pratico. Ma attenzione: questo conto confronta il fondo con il mercato, e un fondo prudente può legittimamente oscillare meno del mercato. La domanda giusta è un’altra: le oscillazioni del fondo sono compatibili con la strategia che Madoff dichiarava? Bernard e Boyle simularono mese per mese quella strategia, con i prezzi veri dei contratti di protezione, e trovarono che avrebbe dovuto avere una deviazione standard di circa il 10,7% all’anno, cioè circa $10{,}7/\sqrt{12}\approx3{,}1\%$ al mese, e una correlazione con l’indice sempre superiore a 0,73, qualunque fosse la scelta dei contratti. Il fondo ha $s=0{,}71\%$ e $r=0{,}35$.

Potrebbe essere sfortuna? Sono stime, calcolate su un campione, e una stima può cadere lontano dal valore vero. È esattamente la domanda a cui il bootstrap risponde, e qui non abbiamo formule comode: per la deviazione standard e per la correlazione di dati che non sono normali, le formule classiche non valgono. Facciamo il bootstrap dei 215 mesi. C’è un dettaglio importante: per la correlazione dobbiamo ricampionare i **mesi**, cioè le coppie (rendimento del fondo, rendimento del mercato) dello stesso mese, così che ogni campione bootstrap conservi il legame tra le due serie. Se ricampionassimo le due serie separatamente, distruggeremmo proprio la correlazione che vogliamo misurare. La figura mostra le 10 000 repliche.

<figure markdown="0">
<svg viewBox="0 0 580 265" style="width:100%;max-width:560px;display:block;margin:auto;font-family:sans-serif;font-size:13px" role="img" aria-label="Due istogrammi verdi di 10 000 repliche bootstrap. A sinistra la deviazione standard mensile del fondo: le repliche stanno tra 0,6 e 0,8 per cento, con intervallo al 95% da 0,63 a 0,78; il valore richiesto dalla strategia dichiarata, 3,1 per cento, sarebbe molto più a destra, fuori dal grafico. A destra la correlazione con il mercato: le repliche stanno tra 0,15 e 0,55, con intervallo da 0,22 a 0,46, mentre la strategia richiede almeno 0,73, segnato da una linea rossa lontana dall’istogramma.">
<text x="150.0" y="30.0" text-anchor="middle" fill="currentColor" font-weight="bold">deviazione standard del fondo (%)</text>
<rect x="30.5" y="205.0" width="5.0" height="0.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="36.5" y="205.0" width="5.0" height="0.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="42.5" y="205.0" width="5.0" height="0.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="48.5" y="205.0" width="5.0" height="0.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="54.5" y="205.0" width="5.0" height="0.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="60.5" y="204.9" width="5.0" height="0.1" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="66.5" y="204.8" width="5.0" height="0.2" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="72.5" y="204.9" width="5.0" height="0.1" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="78.5" y="204.6" width="5.0" height="0.4" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="84.5" y="203.7" width="5.0" height="1.3" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="90.5" y="201.5" width="5.0" height="3.5" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="96.5" y="198.6" width="5.0" height="6.4" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="102.5" y="193.3" width="5.0" height="11.7" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="108.5" y="182.6" width="5.0" height="22.4" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="114.5" y="172.1" width="5.0" height="32.9" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="120.5" y="153.1" width="5.0" height="51.9" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="126.5" y="135.0" width="5.0" height="70.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="132.5" y="117.3" width="5.0" height="87.7" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="138.5" y="103.8" width="5.0" height="101.2" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="144.5" y="82.4" width="5.0" height="122.6" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="150.5" y="75.0" width="5.0" height="130.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="156.5" y="84.6" width="5.0" height="120.4" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="162.5" y="102.3" width="5.0" height="102.7" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="168.5" y="118.0" width="5.0" height="87.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="174.5" y="132.5" width="5.0" height="72.5" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="180.5" y="150.5" width="5.0" height="54.5" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="186.5" y="169.0" width="5.0" height="36.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="192.5" y="182.1" width="5.0" height="22.9" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="198.5" y="191.0" width="5.0" height="14.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="204.5" y="196.8" width="5.0" height="8.2" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="210.5" y="201.8" width="5.0" height="3.2" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="216.5" y="202.8" width="5.0" height="2.2" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="222.5" y="203.7" width="5.0" height="1.3" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="228.5" y="204.4" width="5.0" height="0.6" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="234.5" y="204.9" width="5.0" height="0.1" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="240.5" y="205.0" width="5.0" height="0.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="246.5" y="205.0" width="5.0" height="0.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="252.5" y="205.0" width="5.0" height="0.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="258.5" y="205.0" width="5.0" height="0.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="264.5" y="205.0" width="5.0" height="0.0" fill="#2e9e5b" fill-opacity="0.6"/>
<line x1="109.8" y1="205.0" x2="109.8" y2="70.0" stroke="#4051b5" stroke-width="1.5" stroke-dasharray="5,3"/>
<line x1="198.2" y1="205.0" x2="198.2" y2="70.0" stroke="#4051b5" stroke-width="1.5" stroke-dasharray="5,3"/>
<text x="154.0" y="59.0" text-anchor="middle" fill="#4051b5">IC 95%: [0,63; 0,78]</text>
<line x1="30.0" y1="205.0" x2="270.0" y2="205.0" stroke="currentColor" stroke-width="1"/>
<line x1="30.0" y1="205.0" x2="30.0" y2="209.0" stroke="currentColor" stroke-width="1"/>
<text x="30.0" y="221.0" text-anchor="middle" fill="currentColor">0,5</text>
<line x1="90.0" y1="205.0" x2="90.0" y2="209.0" stroke="currentColor" stroke-width="1"/>
<text x="90.0" y="221.0" text-anchor="middle" fill="currentColor">0,6</text>
<line x1="150.0" y1="205.0" x2="150.0" y2="209.0" stroke="currentColor" stroke-width="1"/>
<text x="150.0" y="221.0" text-anchor="middle" fill="currentColor">0,7</text>
<line x1="210.0" y1="205.0" x2="210.0" y2="209.0" stroke="currentColor" stroke-width="1"/>
<text x="210.0" y="221.0" text-anchor="middle" fill="currentColor">0,8</text>
<line x1="270.0" y1="205.0" x2="270.0" y2="209.0" stroke="currentColor" stroke-width="1"/>
<text x="270.0" y="221.0" text-anchor="middle" fill="currentColor">0,9</text>
<text x="150.0" y="245.0" text-anchor="middle" fill="#e03a3a" font-weight="bold">la strategia richiede circa 3,1%: fuori scala →</text>
<text x="440.0" y="30.0" text-anchor="middle" fill="currentColor" font-weight="bold">correlazione con il mercato r</text>
<rect x="320.5" y="204.4" width="5.0" height="0.6" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="326.5" y="204.3" width="5.0" height="0.7" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="332.5" y="204.3" width="5.0" height="0.7" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="338.5" y="203.0" width="5.0" height="2.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="344.5" y="200.9" width="5.0" height="4.1" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="350.5" y="196.6" width="5.0" height="8.4" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="356.5" y="191.8" width="5.0" height="13.2" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="362.5" y="185.6" width="5.0" height="19.4" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="368.5" y="171.3" width="5.0" height="33.7" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="374.5" y="154.5" width="5.0" height="50.5" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="380.5" y="139.4" width="5.0" height="65.6" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="386.5" y="116.1" width="5.0" height="88.9" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="392.5" y="96.3" width="5.0" height="108.7" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="398.5" y="81.7" width="5.0" height="123.3" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="404.5" y="77.7" width="5.0" height="127.3" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="410.5" y="75.0" width="5.0" height="130.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="416.5" y="83.2" width="5.0" height="121.8" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="422.5" y="106.7" width="5.0" height="98.3" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="428.5" y="128.0" width="5.0" height="77.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="434.5" y="154.8" width="5.0" height="50.2" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="440.5" y="178.4" width="5.0" height="26.6" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="446.5" y="190.3" width="5.0" height="14.7" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="452.5" y="197.0" width="5.0" height="8.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="458.5" y="202.4" width="5.0" height="2.6" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="464.5" y="203.9" width="5.0" height="1.1" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="470.5" y="205.0" width="5.0" height="0.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="476.5" y="205.0" width="5.0" height="0.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="482.5" y="205.0" width="5.0" height="0.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="488.5" y="205.0" width="5.0" height="0.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="494.5" y="205.0" width="5.0" height="0.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="500.5" y="205.0" width="5.0" height="0.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="506.5" y="205.0" width="5.0" height="0.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="512.5" y="205.0" width="5.0" height="0.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="518.5" y="205.0" width="5.0" height="0.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="524.5" y="205.0" width="5.0" height="0.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="530.5" y="205.0" width="5.0" height="0.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="536.5" y="205.0" width="5.0" height="0.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="542.5" y="205.0" width="5.0" height="0.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="548.5" y="205.0" width="5.0" height="0.0" fill="#2e9e5b" fill-opacity="0.6"/>
<rect x="554.5" y="205.0" width="5.0" height="0.0" fill="#2e9e5b" fill-opacity="0.6"/>
<line x1="361.9" y1="205.0" x2="361.9" y2="70.0" stroke="#4051b5" stroke-width="1.5" stroke-dasharray="5,3"/>
<line x1="444.9" y1="205.0" x2="444.9" y2="70.0" stroke="#4051b5" stroke-width="1.5" stroke-dasharray="5,3"/>
<text x="403.4" y="59.0" text-anchor="middle" fill="#4051b5">IC 95%: [0,22; 0,46]</text>
<line x1="320.0" y1="205.0" x2="560.0" y2="205.0" stroke="currentColor" stroke-width="1"/>
<line x1="536.0" y1="205.0" x2="536.0" y2="85.0" stroke="#e03a3a" stroke-width="2.2"/>
<text x="540.0" y="237.0" text-anchor="end" fill="#e03a3a" font-weight="bold">strategia: almeno 0,73</text>
<line x1="320.0" y1="205.0" x2="320.0" y2="209.0" stroke="currentColor" stroke-width="1"/>
<text x="320.0" y="221.0" text-anchor="middle" fill="currentColor">0,1</text>
<line x1="388.6" y1="205.0" x2="388.6" y2="209.0" stroke="currentColor" stroke-width="1"/>
<text x="388.6" y="221.0" text-anchor="middle" fill="currentColor">0,3</text>
<line x1="457.1" y1="205.0" x2="457.1" y2="209.0" stroke="currentColor" stroke-width="1"/>
<text x="457.1" y="221.0" text-anchor="middle" fill="currentColor">0,5</text>
<line x1="525.7" y1="205.0" x2="525.7" y2="209.0" stroke="currentColor" stroke-width="1"/>
<text x="525.7" y="221.0" text-anchor="middle" fill="currentColor">0,7</text>
</svg>
<figcaption>Le 10 000 repliche bootstrap della deviazione standard del fondo e della sua correlazione con l’indice S&amp;P 100, ottenute ricampionando i 215 mesi. Le linee tratteggiate sono i percentili 2,5% e 97,5%. I valori compatibili con la strategia dichiarata stanno molto fuori da entrambi gli intervalli.</figcaption>
</figure>

L’intervallo al 95% per la deviazione standard mensile del fondo va da 0,63% a 0,78%: il valore richiesto dalla strategia, 3,1%, è quattro volte più grande dell’estremo superiore. L’intervallo per la correlazione va da 0,22 a 0,46: il valore minimo richiesto dalla strategia, 0,73, è lontanissimo. Non è sfortuna. Con 215 mesi le stime sono abbastanza precise da escludere con grande sicurezza che il fondo stesse facendo ciò che diceva. È lo stesso confronto per la correlazione di Pearson e Lee. Con 1078 coppie di padri e figli, il bootstrap dà per $r=0{,}51$ un errore standard di circa 0,021 e un intervallo al 95% da 0,47 a 0,56. L’intervallo è circa tre volte più stretto di quello di Madoff: in parte perché il campione è cinque volte più grande, e $\sqrt5\approx2{,}2$, in parte perché una correlazione più vicina a 1 è anche più stabile da un campione all’altro.

### Laboratorio: i 215 mesi di Fairfield Sentry {: #lab-madoff }

Il terzo script contiene i 215 rendimenti mensili del fondo e del mercato. Stampa per ciascuna serie la media, la deviazione standard campionaria, il numero di mesi negativi e la correlazione tra ogni mese e il successivo, che serve a controllare l’ipotesi di indipendenza. Poi calcola la correlazione tra le due serie e fa il bootstrap dei mesi, con 10 000 repliche, per la deviazione standard del fondo e per la correlazione, con gli intervalli al 95% con i percentili.

<div class="psi-exec" markdown="1">
```python
import numpy as np

# Rendimenti mensili in %, da dicembre 1990 a ottobre 2008 (215 mesi):
# il fondo Fairfield Sentry, che girava i soldi a Madoff, e l'indice
# S&P 100, cioè le azioni che Madoff diceva di comprare.
FONDO = """
2.77 3.01 1.4 0.52 1.32 1.82 0.3 1.98 1 0.73 2.75 0.01 1.56 0.42 2.72
0.94 2.79 -0.27 1.22 -0.09 0.85 0.33 1.33 1.35 1.36 -0.09 1.86 1.79
-0.01 1.65 0.79 0.02 1.71 0.28 1.71 0.19 0.39 2.11 -0.44 1.45 1.75 0.44
0.23 1.71 0.35 0.75 1.81 -0.64 0.6 0.85 0.69 0.78 1.62 1.65 0.43 1.02
-0.24 1.63 1.53 0.44 1.03 1.42 0.66 1.16 0.57 1.34 0.15 1.86 0.2 1.16
1.03 1.51 0.41 2.38 0.67 0.8 1.1 0.57 1.28 0.68 0.28 2.32 0.49 1.49 0.36
0.85 1.23 1.68 0.36 1.69 1.22 0.76 0.21 0.98 1.86 0.78 0.26 1.99 0.11
2.22 0.29 1.45 1.7 0.36 0.87 0.66 1.05 1.54 0.32 2.14 0.13 1.77 0.27 1.3
0.73 0.58 1.26 0.18 0.86 0.62 0.36 2.14 0.08 1.07 1.26 0.26 0.17 0.38
0.94 0.66 1.22 1.14 0.12 -0.04 0.53 0.39 1.09 2.05 0.19 3.29 -0.13 0.06
0.66 0.09 0 -0.35 -0.05 1.85 0.03 0.9 0.93 1.37 0.16 0.86 1.26 -0.14
0.25 0.88 0.44 -0.01 0.37 0.59 1.21 0.02 1.26 0.46 0.03 0.79 0.24 0.51
0.37 0.85 0.14 0.63 0.46 0.13 0.16 0.89 1.61 0.75 0.54 0.7 0.2 1.31 0.94
0.7 0.51 1.06 0.77 0.68 0.42 0.86 0.86 0.29 -0.11 1.64 0.98 0.81 0.34
0.17 0.31 0.97 0.46 1.04 0.23 0.63 0.06 0.18 0.93 0.81 -0.06 0.72 0.71
0.5 -0.06
"""
MERCATO = """
1.54 4.95 6.83 2.11 0 4.14 -4.60 4.81 0.92 -2.54 1.12 -4.37 9.53 -1.39
1.24 -1.89 3.14 0.35 -1.81 3.13 -2.90 -0.03 -0.41 2.65 0.99 1.24 1.52
1.64 -1.75 2.56 -0.20 -0.56 3.36 -1.55 1.54 -0.57 0.87 3.78 -2.68 -4.94
0.67 2.12 -3.21 3.61 2.91 -2.14 2.26 -3.73 1.70 1.84 4.38 3.09 3.83 4.04
2.10 3.25 -0.81 4.82 -0.04 3.86 1.49 4.10 1.17 0.83 1.33 2.47 0.23 -4.82
2.15 5.11 2.86 7.74 -1.83 7.20 -0.42 -4.08 6.58 5.22 4.17 7.98 -6.55
5.17 -4.42 5.13 0.18 1.92 7.07 5.38 1.43 -1.39 4.82 -0.65 -14.52 4.71
8.90 7.49 4.65 6.03 -3.44 4.56 4.49 -2.51 6.96 -3.01 1.31 -2.87 6.64
3.03 7.32 -4.86 -2.07 10.35 -4.13 -2.54 3.77 -0.96 5.72 -8.17 -1.17
-7.14 -1.55 4.19 -10.42 -7.66 9.10 0.12 -2.20 -1.56 -7.19 -7.67 2.13
7.42 -0.09 -1.85 -1.93 2.75 -7.87 -0.60 -7.38 -6.38 0.42 -11.62 10.79
6.13 -7.12 -2.74 -1.67 0.89 8.48 3.80 1.49 1.81 0.82 -0.95 4.30 0.15
5.77 1.73 0.75 -2.38 -1.86 0.79 1.60 -2.92 0.20 -0.73 1.08 3.11 3.20
-1.81 1.69 -2.19 -1.62 2.13 -1.14 2.60 -1.45 0.45 -1.77 3.20 -0.79 1.54
0.35 1.19 1.38 -2.47 -0.28 1.58 2.26 2.99 3.31 1.42 1.66 0.96 -3.46 0.96
4.73 3.20 -1.38 -2.46 1.73 3.93 1.39 -4.47 -0.92 -6.21 -4.58 0.01 4.45
-0.29 -9.08 0.49 1.19 -8.01 -14.59
"""
fondo = np.array(FONDO.split(), dtype=float)
mercato = np.array(MERCATO.split(), dtype=float)
n = len(fondo)


def autocorrelazione(x):
    """Correlazione tra ogni mese e il mese successivo."""
    return np.corrcoef(x[:-1], x[1:])[0, 1]


for nome, x in [("fondo", fondo), ("mercato", mercato)]:
    print(f"{nome:8s} media {x.mean():5.2f}%  s {x.std(ddof=1):5.2f}%  "
          f"mesi negativi {np.sum(x < 0):3d}  "
          f"autocorrelazione {autocorrelazione(x):5.2f}")
r = np.corrcoef(fondo, mercato)[0, 1]
print(f"correlazione fondo-mercato r = {r:.2f}")

# Bootstrap: si ricampionano i MESI, cioè le coppie (fondo, mercato),
# così che ogni replica conservi il legame tra le due serie.
rng = np.random.default_rng(2008)
B = 10_000
indici = rng.integers(0, n, size=(B, n))
s_rep = fondo[indici].std(axis=1, ddof=1)
r_rep = np.array([np.corrcoef(fondo[i], mercato[i])[0, 1]
                  for i in indici])
for nome, rep in [("s del fondo", s_rep), ("r", r_rep)]:
    basso, alto = np.percentile(rep, [2.5, 97.5])
    print(f"{nome:12s} SE bootstrap {rep.std(ddof=1):.3f}  "
          f"IC 95% [{basso:.2f}; {alto:.2f}]")

# Che cosa dovremmo vedere se la strategia dichiarata fosse vera:
# deviazione standard circa 10,7% all'anno, cioè 10,7 / radice(12)
# al mese, e correlazione con l'indice almeno 0,73.
print(f"strategia dichiarata: s circa {10.7 / np.sqrt(12):.1f}% al mese,"
      f" r almeno 0,73")
```
</div>

L’ultima riga ricorda i valori della strategia dichiarata, che stanno fuori da entrambi gli intervalli. Una curiosità che Markopolos notò per altre vie: la correlazione tra un mese e il successivo è praticamente zero per il mercato, ma è $-0{,}22$ per il fondo, come se un mese un po’ più alto fosse seguito da uno un po’ più basso. Rendimenti scelti a tavolino per sembrare regolari tendono a comportarsi così. Prova a togliere dal campione gli ultimi dodici mesi, quelli della crisi, cambiando `n` e le due liste: gli intervalli si allargano di poco e le conclusioni non cambiano.

## Atto VII — Come si legge un intervallo al 95% {: #lettura }

Abbiamo costruito molti intervalli «al 95%»: con la $\sigma$ nota, con l’errore standard, con i percentili del bootstrap. Che cosa vuol dire, esattamente, quel 95%? Per il sondaggio abbiamo ottenuto $[0{,}62;\;0{,}91]$. Viene spontaneo dire: «la probabilità che la vera frazione $p$ stia tra 0,62 e 0,91 è del 95%». Questa frase, che quasi tutti dicono, nella statistica che abbiamo costruito è sbagliata. Vediamo perché, e vediamo anche in quale altra statistica diventa giusta.

### La lettura frequentista: una procedura che copre {: #frequentista }

Nel ragionamento dell’Atto III il parametro $p$ è un numero fisso. Non è una variabile aleatoria: la frazione di sì in tutto il corso è quella che è, anche se non la conosciamo. Aleatori sono i dati, e quindi gli estremi dell’intervallo. Prima del sondaggio, l’intervallo $\bar X_n\pm1{,}96\,\operatorname{SE}$ è un intervallo aleatorio, e la frase giusta è: la **procedura** produce un intervallo che contiene $p$ con probabilità circa 0,95. Dopo il sondaggio l’intervallo è diventato $[0{,}62;\;0{,}91]$, due numeri fissi, e $p$ è un altro numero fisso: o $p$ sta tra 0,62 e 0,91, o non ci sta. Non c’è più niente di aleatorio a cui dare una probabilità. Il 95% descrive la procedura, non questo intervallo: se tutti gli statistici del mondo usano questa procedura per tutta la vita, circa il 95% dei loro intervalli contiene il valore vero, e non sanno quali. Questa lettura, in cui la probabilità è una frequenza su ripetizioni immaginate, si chiama **frequentista**, ed è quella del polo ontico della [Settimana 1](../settimana_01/index.md). Il nome *intervallo di confidenza* e la sua teoria si devono al matematico polacco Jerzy Neyman, che li pubblicò nel 1937 proprio per evitare di dare probabilità ai parametri.

Possiamo controllare questa lettura con una simulazione, facendo per un momento la parte di chi conosce la verità. Il widget fissa una frazione vera $p$ e simula cento sondaggi di $n$ risposte. Per ciascuno calcola $\hat p$ e l’intervallo $\hat p\pm z\cdot\operatorname{SE}$, con l’errore standard $s/\sqrt n$ calcolato sulle sue $n$ risposte, e lo disegna come un segmento: blu se contiene $p$, rosso se lo manca. La linea arancione verticale è il valore vero.

#### Esplora: cento intervalli, un solo valore vero {: #widget-copertura }

<div class="s10-box" id="s10-cop">
  <label>p vera = <input type="range" id="s10-cop-p" min="0.05" max="0.95" step="0.05" value="0.75"> <b id="s10-cop-pv">0,75</b></label>
  <label>n = <input type="range" id="s10-cop-n" min="5" max="200" step="1" value="34"> <b id="s10-cop-nv">34</b></label>
  <label>Livello: <select id="s10-cop-z">
    <option value="1">68% (z = 1)</option>
    <option value="1.96" selected>95% (z = 1,96)</option>
    <option value="3">99,7% (z = 3)</option>
  </select></label>
  <button type="button" id="s10-cop-b">Altri 100 sondaggi</button>
  <svg class="s10-svg" id="s10-cop-svg" viewBox="0 0 560 358" role="img" aria-label="Cento segmenti orizzontali, uno per sondaggio simulato, ciascuno centrato sulla proporzione stimata in quel sondaggio. Una linea arancione verticale segna il valore vero p. I segmenti che la attraversano sono blu, quelli che la mancano sono rossi."></svg>
  <div class="s10-out" id="s10-cop-out"></div>
</div>
<script>
document.addEventListener('DOMContentLoaded', function () {
  var NS = 'http://www.w3.org/2000/svg', seed = 1937, r, tot = 0, coperti = 0;
  var sp = document.getElementById('s10-cop-p'), sn = document.getElementById('s10-cop-n');
  var sz = document.getElementById('s10-cop-z'), svg = document.getElementById('s10-cop-svg');
  var out = document.getElementById('s10-cop-out');
  function rng(a) {
    return function () {
      a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function it(x, d) { return x.toFixed(d).replace('.', ','); }
  function el(tag, attrs, txt) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (txt != null) e.textContent = txt;
    svg.appendChild(e); return e;
  }
  function riparti() { r = rng(seed); tot = 0; coperti = 0; }
  function cento() {
    var p = +sp.value, n = +sn.value, z = +sz.value, x0 = 30, x1 = 545, top = 12;
    function X(v) { return x0 + v * (x1 - x0); }
    document.getElementById('s10-cop-pv').textContent = it(p, 2);
    document.getElementById('s10-cop-nv').textContent = n;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var qui = 0;
    for (var j = 0; j < 100; j++) {
      var k = 0; for (var i = 0; i < n; i++) if (r() < p) k++;
      var ph = k / n, se = Math.sqrt(ph * (1 - ph) / (n - 1)), a = ph - z * se, b = ph + z * se;
      var ok = a <= p + 1e-12 && p <= b + 1e-12; if (ok) qui++;
      var y = top + j * 3;
      el('line', { x1: X(Math.max(0, a)), y1: y, x2: X(Math.min(1, b)) + 0.8, y2: y, stroke: ok ? '#4051b5' : '#e03a3a', 'stroke-width': 2 });
    }
    tot += 100; coperti += qui;
    var yb = top + 300 + 4;
    el('line', { x1: X(p), y1: top - 6, x2: X(p), y2: yb, stroke: '#e07a1f', 'stroke-width': 2 });
    el('line', { x1: x0, y1: yb, x2: x1, y2: yb, stroke: 'currentColor' });
    for (var t = 0; t <= 10; t += 1) {
      el('line', { x1: X(t / 10), y1: yb, x2: X(t / 10), y2: yb + 5, stroke: 'currentColor' });
      el('text', { x: X(t / 10), y: yb + 18, 'text-anchor': 'middle', fill: 'currentColor' }, it(t / 10, 1));
    }
    el('text', { x: X(p), y: yb + 34, 'text-anchor': 'middle', fill: '#e07a1f' }, 'valore vero p');
    out.innerHTML = 'In questi 100 sondaggi l’intervallo contiene p <b class="s10-blu">' + qui + '</b> volte e lo manca <b class="s10-rosso">' + (100 - qui) + '</b> volte. ' +
      'In tutti i ' + tot + ' sondaggi simulati con questi valori lo contiene il <b class="s10-blu">' + it(100 * coperti / tot, 1) + '%</b> delle volte.';
  }
  [sp, sn, sz].forEach(function (c) { c.addEventListener('input', function () { riparti(); cento(); }); });
  sz.addEventListener('change', function () { riparti(); cento(); });
  document.getElementById('s10-cop-b').addEventListener('click', function () { cento(); this.blur(); });
  riparti();
  cento();
});
</script>

Premi più volte «Altri 100 sondaggi». Ogni volta qualche segmento rosso cambia posto, ma la percentuale complessiva si stabilizza attorno al 94%: è il 95% promesso, con un piccolo difetto dovuto al fatto che 34 risposte bernoulliane non sono ancora una normale perfetta. Con il livello del 68% i segmenti rossi diventano circa uno su tre; con il 99,7% quasi spariscono, ma i segmenti si allungano. Poi prova un caso difficile: $p=0{,}05$ con $n=20$. Molti sondaggi non trovano nessun sì, la stima vale 0 e l’errore standard calcolato vale 0 anch’esso, quindi l’intervallo si riduce a un punto e manca $p$. La copertura scende sotto il 65%. La formula dell’errore standard, e anche il bootstrap, che in quei sondaggi ricampionerebbe soltanto zeri, hanno bisogno di campioni abbastanza ricchi da mostrare la variabilità della popolazione.

Il widget mostra anche perché, davanti a un solo intervallo, la frase «$p$ sta lì dentro con probabilità 95%» non ha senso frequentista: noi, che fissiamo $p$, vediamo quali segmenti sono rossi; chi ha fatto un solo sondaggio vede un solo segmento, senza colore.

### La lettura bayesiana: l’intervallo di credibilità {: #bayesiana }

Eppure la frase sbagliata è quella che vorremmo dire: vorremmo un intervallo che contiene il parametro con probabilità del 95%, dati i nostri dati. Per poterla dire bisogna cambiare il modo di intendere la probabilità e passare al polo epistemico della [Settimana 1](../settimana_01/index.md): la probabilità come misura della nostra incertezza. In questa lettura, che si chiama **bayesiana**, il parametro $p$ non è aleatorio nel mondo, ma è incerto per noi, e la nostra incertezza su di lui si descrive con una distribuzione. Prima dei dati abbiamo una distribuzione **a priori**; dopo i dati la aggiorniamo con il teorema di Bayes della [Settimana 2](../settimana_02/index.md) e otteniamo la distribuzione **a posteriori**. Un intervallo che contiene il 95% della probabilità a posteriori si chiama **intervallo di credibilità** al 95%, e per lui la frase «con probabilità 0,95 il parametro sta qui, dati i dati osservati» è esattamente giusta.

Il meccanismo che produce la distribuzione a posteriori lo studieremo nella Settimana 12; qui ci limitiamo a mostrarne il risultato. Se prima del sondaggio consideriamo tutti i valori di $p$ tra 0 e 1 ugualmente plausibili, dopo 26 sì e 8 no la distribuzione a posteriori di $p$ è una distribuzione detta Beta, che ha media $27/36=0{,}75$, e l’intervallo che lascia fuori il 2,5% della probabilità da ciascuna parte è $[0{,}60;\;0{,}87]$. I numeri sono vicini a quelli dell’intervallo di confidenza, $[0{,}62;\;0{,}91]$, e con campioni grandi lo diventano sempre di più. Il significato è diverso. L’intervallo di confidenza è il risultato di una procedura che, ripetuta, ha successo il 95% delle volte; l’intervallo di credibilità è una affermazione sul parametro, che richiede di aver dichiarato una distribuzione a priori.

Curiosamente, Gosset ragionava già così. Nell’articolo del 1908 confronta due sonniferi su dieci pazienti e conclude che «le probabilità sono circa 666 contro uno che il 2 sia il sonnifero migliore»: una frase sulla probabilità di un’affermazione sul parametro, cioè una frase che oggi chiameremmo bayesiana. Fu proprio per separare le due letture che, trent’anni dopo, Neyman costruì la teoria degli intervalli di confidenza. Nella pratica conviene ricordare la regola più semplice: quando qualcuno scrive «intervallo di confidenza al 95%», il 95% riguarda la procedura; quando scrive «intervallo di credibilità al 95%», riguarda il parametro.

!!! example "Sosta di verifica"
    Per un benchmark otteniamo l’intervallo di confidenza al 95% $[3{,}02;\;3{,}38]$ secondi per il tempo medio di esecuzione. Quali frasi sono corrette nella lettura frequentista? (1) «Il tempo medio vero sta tra 3,02 e 3,38 con probabilità 0,95.» (2) «Il 95% delle esecuzioni dura tra 3,02 e 3,38 secondi.» (3) «Se rifacessimo il benchmark molte volte, circa il 95% degli intervalli costruiti così conterrebbe il tempo medio vero.» (4) «Con un intervallo di credibilità al 95% calcolato da una distribuzione a posteriori, la frase (1) sarebbe corretta.»

    ??? esempio-svolto "Risposta"
        Sono corrette la (3) e la (4). La (1) dà una probabilità al parametro, che nella lettura frequentista è un numero fisso: dopo i dati l’intervallo contiene il tempo medio vero oppure no. La (2) è un errore diverso e frequentissimo: l’intervallo riguarda la **media** dei tempi, non le singole esecuzioni, che sono molto più disperse; una singola esecuzione può durare 4 secondi anche se l’intervallo della media è stretto. La (3) è la definizione della procedura. La (4) è la lettura bayesiana, che però richiede di aver scelto una distribuzione a priori.

### Che cosa garantisce il bootstrap, e che cosa no {: #limiti }

Il bootstrap sembra magico, e conviene sapere con precisione quando funziona. Funziona quando il campione è un campione i.i.d. della popolazione ed è abbastanza grande da somigliarle: allora la distribuzione empirica è vicina a $F$, e le repliche si distribuiscono quasi come le stime che otterremmo con nuovi campioni. Ognuna delle tre condizioni può mancare.

La prima condizione è l’indipendenza. Torniamo alle case di Pellegrini, e all’errore standard 0,71 della crescita media dal 1976 al 2000. Quel numero suppone che i 25 tassi annui siano indipendenti. Non lo sono: la correlazione tra il tasso di un anno e quello dell’anno successivo è 0,68. Le case attraversano periodi di boom e periodi di crisi che durano parecchi anni, e un anno di forte crescita è quasi sempre seguito da un altro anno di forte crescita. È l’avvertenza che Gosset aveva scritto già nel 1908, e che trovi nella [Lettura A](#gosset): quando gli esperimenti successivi sono correlati positivamente, la variabilità che si vede è troppo bassa, e anche l’errore standard. Con una correlazione di 0,68 tra anni vicini, la media di 25 anni è molto meno precisa di quanto direbbe la formula, perché 25 anni che si somigliano a gruppi valgono come molti meno anni indipendenti. Il bootstrap che ricampiona gli anni uno per uno ha lo stesso difetto: rimescolando gli anni distrugge proprio la memoria che rende la serie incerta, e dà intervalli troppo stretti. Per le serie storiche esistono versioni che ricampionano blocchi di anni consecutivi, ma il punto è più generale e vale per ogni metodo di questa settimana: prima di calcolare un errore standard bisogna chiedersi se i dati sono indipendenti. Per Pellegrini la conclusione non cambia, perché nove errori standard sono tanti anche se l’errore standard vero fosse il doppio; ma il numero «nove» non va preso alla lettera.

La seconda condizione è un campione abbastanza grande. Il bootstrap può soltanto rimescolare i valori che ha: nel campione bootstrap delle dodici latenze non comparirà mai un valore sopra 139 ms, anche se nella popolazione i tempi di 300 ms esistono. Con pochi dati le code della popolazione sono quasi invisibili, e il bootstrap le sottostima, come ha mostrato il caso di $p=0{,}05$ con $n=20$ nel widget. La terza condizione riguarda la statistica: il bootstrap funziona bene per le medie, le mediane, le deviazioni standard e le correlazioni, ma male per le statistiche che dipendono da un solo valore estremo, come il massimo del campione. Il massimo di un campione bootstrap non può mai superare il massimo dei dati, e coincide con lui in circa due campioni bootstrap su tre: la distribuzione bootstrap del massimo è schiacciata contro il valore osservato e non dice nulla di quanto potrebbe essere grande il massimo vero.

C’è infine un limite che nessun metodo può superare. Il bootstrap misura l’incertezza dovuta al caso del campionamento, non la verità dei dati. Se i dati sono falsi, come quelli di Madoff, il bootstrap descrive con precisione dati falsi: la deviazione standard di 0,71% era stimata benissimo. La truffa si vede soltanto confrontando le stime con ciò che la storia dichiarata imponeva, cioè con un modello. I numeri, da soli, non sanno da dove vengono.

### Il bootstrap in informatica {: #bootstrap-informatica }

Per un informatico il bootstrap è prezioso perché trasforma un problema di matematica in un problema di programmazione. Nei benchmark si usa per dare l’intervallo di confidenza della mediana o di un percentile dei tempi di risposta, che sono quasi sempre asimmetrici e per cui l’errore standard della media dice poco; con la cautela, vista sopra, che percentili molto alti come il p99 richiedono molti dati. Nei test A/B, quando si confrontano due versioni di un sito o di un algoritmo, si usa per l’intervallo della differenza tra le due medie, ricampionando separatamente gli utenti delle due versioni. Nell’apprendimento automatico si usa per dare un intervallo all’accuratezza di un modello sull’insieme di prova, ricampionando gli esempi; e un’intera famiglia di algoritmi, che il loro inventore Leo Breiman chiamò *bagging* nel 1996, cioè *bootstrap aggregating*, addestra molti modelli su molti campioni bootstrap dei dati e ne fa la media, come le foreste casuali.

In tutti questi casi valgono le stesse avvertenze: i dati devono essere indipendenti, per esempio richieste di utenti diversi e non misure ravvicinate dello stesso server, che spesso si somigliano; il campione deve essere abbastanza grande per la statistica che si stima; e il risultato misura il rumore del campionamento, non gli errori di misura o i dati sbagliati. Il messaggio della settimana per un ingegnere del software si può riassumere così: non serve memorizzare decine di tabelle statistiche, perché con un ciclo `for` di dieci righe si possono calcolare l’errore standard e l’intervallo di confidenza di qualunque metrica, purché i dati siano un vero campione e si sappia leggere che cosa vuol dire il «95%».

## Lettura A — William Gosset, la birreria e i cartoncini {: #gosset .psi-facoltativo }

Questa lettura è facoltativa e non è richiesta all’esame. Racconta da dove viene la distribuzione $t$ dell’[Atto III](#t-student), e come Gosset si convinse di avere ragione con una simulazione fatta a mano.

Nel 1899 la birreria Arthur Guinness & Son di Dublino assunse un giovane chimico di Oxford, William Sealy Gosset (1876–1937). La Guinness era allora la più grande birreria del mondo e aveva cominciato ad assumere laureati in scienze per rendere più regolare la qualità della birra: quale varietà di orzo dava il malto migliore, quanto luppolo conservava meglio la birra, come contare il lievito nelle vasche. Gosset si accorse presto che le domande della birreria avevano tutte la stessa forma: c’erano pochi dati, perché ogni prova costava una stagione di raccolto o una cotta di birra, e bisognava decidere lo stesso. Nel 1906 la Guinness lo mandò per un anno a Londra, nel laboratorio di Karl Pearson, a imparare la statistica. Lì Gosset scrisse due articoli. Il primo, nel 1907, riguardava proprio il conteggio delle cellule di lievito, e vi ritrovò la distribuzione di Poisson della [Settimana 5](../settimana_05/index.md#poisson). Il secondo, nel 1908, si intitolava *The probable error of a mean*, cioè «L’errore probabile di una media». Per una regola della birreria, che non voleva far sapere ai concorrenti nulla dei propri metodi, entrambi uscirono firmati con uno pseudonimo: *Student*, lo studente.

L’articolo del 1908 parte dal problema che abbiamo incontrato nell’[Atto III](#t-student). Per giudicare una media si usava la normale con deviazione standard $s/\sqrt n$, cioè l’errore standard, come se $s$ fosse il valore vero $\sigma$. Gosset osserva:

> «Ma, a mano a mano che il numero degli esperimenti diminuisce, il valore della deviazione standard trovato dal campione di esperimenti diventa a sua volta soggetto a un errore crescente, finché i giudizi raggiunti in questo modo possono diventare del tutto fuorvianti.»
> — Student (W. S. Gosset), «The probable error of a mean», *Biometrika* 6 (1908), p. 1 (tradotto dall’inglese)

In altre parole: anche $s$ è una stima, che cambia da un campione all’altro, e con pochi dati è una stima molto incerta. Gosset trovò la formula esatta della distribuzione di $T=(\bar X_n-\mu)/(S/\sqrt n)$ per osservazioni normali, la distribuzione $t$ di Student, e ne stampò le tabelle, con i valori critici più grandi di 1,96 di cui abbiamo parlato nell’Atto III: per il 95%, circa 3,18 con 4 osservazioni, 2,26 con 10, 2,03 con 34. Qui ci interessa come si convinse di avere ragione, prima ancora di avere la formula. Lo racconta lui stesso, nella sesta sezione dell’articolo.

Prese le misure di 3000 detenuti inglesi, l’altezza e la lunghezza del dito medio sinistro, che un collega aveva pubblicato qualche anno prima. Scrisse le misure di ciascun detenuto su un cartoncino, mescolò con cura i 3000 cartoncini, li estrasse uno a uno e ricopiò i numeri in un registro nell’ordine di estrazione. Poi divise il registro in gruppi consecutivi di quattro: 750 campioni di dimensione 4, presi da una popolazione nota. Per ciascuno calcolò la media, la deviazione standard e il rapporto tra la distanza della media dal valore vero e la deviazione standard del campione, e confrontò i 750 valori con la sua curva. Era una simulazione, fatta a mano quarant’anni prima che esistessero i computer: per controllare la sua curva, Gosset estrasse tanti campioni da una popolazione conosciuta e guardò come si distribuivano le stime. È esattamente ciò che faremo nel laboratorio qui sotto, ed è anche l’idea da cui è nato il [bootstrap](#efron).

Nello stesso articolo c’è un’avvertenza che a noi interessa moltissimo. Per stimare la deviazione standard con più dati, scrive Gosset, si possono mettere insieme molte serie di esperimenti fatti in tempi diversi; ma «a causa dei cambiamenti nel tempo, il valore ottenuto è quasi sempre troppo basso, perché gli esperimenti successivi sono correlati positivamente». Quando i dati vicini nel tempo si somigliano, la variabilità che vediamo sottostima quella vera. È l’ipotesi di indipendenza che si incrina, come abbiamo visto con le [case di Pellegrini](#limiti).

### Laboratorio: i cartoncini di Gosset al computer {: #lab-gosset }

Lo script rifà l’esperimento di Gosset con una popolazione che abbiamo già incontrato: le altezze dei 1078 figli misurati da Pearson e Lee, in classi larghe un pollice. Poiché conosciamo l’intera popolazione, conosciamo anche i parametri veri, $\mu\approx173{,}1$ cm e $\sigma^2\approx48{,}7$ cm². Lo script estrae 20 000 campioni di dimensione $n=4$, 10, 34 e 100. Per ogni $n$ stampa la media delle 20 000 varianze campionarie calcolate dividendo per $n-1$ e dividendo per $n$, da confrontare con 48,7, e la frazione di campioni in cui l’intervallo $\bar x\pm1{,}96\cdot(\text{deviazione standard})/\sqrt n$ contiene la media vera, prima usando la $\sigma$ vera e poi usando la $s$ del campione. Alla fine riprova con $n=4$ usando 3,18 al posto di 1,96. A differenza di Gosset, dopo ogni estrazione il programma rimette il cartoncino nel mazzo: con 1078 cartoncini e campioni di quattro la differenza non si vede.

<div class="psi-exec" markdown="1">
```python
import numpy as np

rng = np.random.default_rng(1908)

# La popolazione: le altezze dei 1078 figli misurati da Pearson e
# Lee, in classi larghe un pollice (2,54 cm). Una misura caduta sul
# confine fra due classi conta metà in ciascuna: da qui i ",5".
centri = np.arange(59.5, 79.0, 1.0) * 2.54          # in centimetri
freq = np.array([2, 1.5, 3.5, 20.5, 38.5, 61.5, 89.5, 148, 173.5,
                 149.5, 128, 108, 63, 42, 29, 8.5, 4, 4, 3, 0.5])
p = freq / freq.sum()
mu = np.sum(p * centri)                       # parametri veri: qui
sigma2 = np.sum(p * (centri - mu) ** 2)       # li conosciamo perché
sigma = np.sqrt(sigma2)                       # la popolazione è nota
print(f"popolazione: mu = {mu:.1f} cm, sigma^2 = {sigma2:.1f} cm^2")

cumulata = np.cumsum(p)
cumulata[-1] = 1.0                            # niente errori di arrotondamento


def campioni(n, quanti):
    """Restituisce `quanti` campioni i.i.d. di n altezze (una riga
    per campione): come pescare n cartoncini, rimettendoli nel
    mazzo dopo ogni estrazione."""
    u = rng.random((quanti, n))
    return centri[np.searchsorted(cumulata, u)]


QUANTI = 20_000
print("\n  n   media S^2   media con /n   copre (sigma)   copre (s)")
for n in [4, 10, 34, 100]:
    x = campioni(n, QUANTI)
    media = x.mean(axis=1)
    s2 = x.var(axis=1, ddof=1)          # ddof=1: si divide per n - 1
    s2_n = x.var(axis=1, ddof=0)        # ddof=0: si divide per n
    # Quante volte l'intervallo media ± 1,96 * (dev. standard)/radice(n)
    # contiene la media vera mu? Prima con sigma vera, poi con s.
    copre_sigma = np.abs(media - mu) <= 1.96 * sigma / np.sqrt(n)
    copre_s = np.abs(media - mu) <= 1.96 * np.sqrt(s2) / np.sqrt(n)
    print(f"{n:3d}   {s2.mean():9.1f}   {s2_n.mean():12.1f}"
          f"   {copre_sigma.mean():13.1%}   {copre_s.mean():9.1%}")

# Con n = 4 Student propose di allargare: 3,18 al posto di 1,96.
x = campioni(4, QUANTI)
s = x.std(axis=1, ddof=1)
copre = np.abs(x.mean(axis=1) - mu) <= 3.18 * s / np.sqrt(4)
print(f"\nn = 4 con 3,18 al posto di 1,96: copre il {copre.mean():.1%}")
```
</div>

Leggiamo i risultati. Nella prima colonna la media delle varianze campionarie, calcolate dividendo per $n-1$, è vicina a 48,7 per ogni $n$: lo stimatore è corretto, come promesso. Nella seconda, dividendo per $n$, con quattro dati si ottiene circa 36, cioè i tre quarti della varianza vera, come prevede il fattore $(n-1)/n=3/4$; con cento dati la differenza quasi scompare. Nella terza colonna l’intervallo costruito con la $\sigma$ vera contiene la media vera circa il 95% delle volte, per ogni $n$. Nella quarta si vede la scoperta di Gosset: con la $s$ del campione e quattro dati, l’intervallo contiene la media vera soltanto nell’86% dei campioni circa, non nel 95%. Con dieci dati si sale al 92%, con 34 e con 100 si è di nuovo vicini al 95%. L’ultima riga mostra il rimedio: con 3,18 al posto di 1,96 la copertura torna al 94–95% anche con quattro dati. Prova a cambiare il seme del generatore, o le dimensioni dei campioni: i numeri oscillano di qualche decimale, ma il quadro resta lo stesso.

## Lettura B — Il test di permutazione, con i dati di Student {: #permutazione .psi-facoltativo }

Questa lettura è facoltativa e non è richiesta all’esame. Mostra un’altra idea nata dal ricampionamento, il test di permutazione, che risponde a una domanda diversa da quella degli intervalli: una differenza osservata è reale, o potrebbe essere soltanto rumore?

Nell’articolo del 1908 Gosset usa i dati di due medici, Arthur Cushny e Alexander Peebles, che avevano dato a dieci pazienti due sonniferi diversi, in notti diverse, e misurato le ore di sonno guadagnate. Per ogni paziente conta la differenza tra il sonnifero 2 e il sonnifero 1, in ore: +1,2, +2,4, +1,3, +1,3, 0, +1,0, +1,8, +0,8, +4,6 e +1,4. La media delle differenze è 1,58 ore. Il sonnifero 2 è davvero migliore, o la differenza potrebbe venire dal caso?

Il ragionamento del test è questo. Supponiamo che i due sonniferi siano in realtà equivalenti: è l’ipotesi che vogliamo mettere alla prova. Allora, per ciascun paziente, quale dei due sonniferi abbia dato il risultato più alto è una questione di caso, e la differenza avrebbe potuto uscire con il segno opposto con la stessa probabilità. Possiamo quindi elencare tutti i modi di cambiare i segni alle dieci differenze: sono $2^{10}=1024$, tutti ugualmente probabili se l’ipotesi è vera. Per ciascuno calcoliamo la media e contiamo in quanti casi la media è almeno grande quanto quella osservata, 1,58. Qui il conto si fa a mente: 1,58 è la media con tutti i segni positivi, e cambiare il segno anche a una sola differenza diversa da zero la abbassa, perché la differenza più piccola, 0,8, cambiata di segno, abbassa la somma di 1,6 e la media di 0,16. Gli unici due casi con media almeno 1,58 sono quello con tutti i segni positivi e quello che cambia soltanto il segno dello zero, cioè lo stesso. La frazione è $2/1024\approx0{,}002$.

Questa frazione si chiama **p-value**: la probabilità, se l’ipotesi fosse vera, di osservare un risultato almeno così estremo come quello osservato. Un p-value di due su mille dice che, se i due sonniferi fossero equivalenti, un risultato come quello di Cushny e Peebles sarebbe molto raro: è un forte indizio contro l’equivalenza. Gosset, con le sue tabelle e una distribuzione a priori uniforme, aveva trovato una probabilità di 0,9985 che il sonnifero 2 fosse migliore, cioè un complemento di 0,0015: un numero molto vicino al nostro, ottenuto per una strada del tutto diversa. Il test di permutazione non usa formule né ipotesi sulla normalità dei dati, ma soltanto la simmetria che l’ipotesi impone. L’idea di confrontare il risultato osservato con tutti i rimescolamenti possibili si deve a Ronald Fisher, che la propose nel 1935; quando i rimescolamenti sono troppi per elencarli tutti, se ne estrae a caso qualche migliaio, e il calcolo diventa un ciclo `for`, come il bootstrap. Il p-value va letto con cautela: non è la probabilità che l’ipotesi sia vera, e un p-value piccolo dice che un effetto c’è, non che è grande. Le insidie del suo uso, come quella del controllo ripetuto dei dati della [Settimana 1](../settimana_01/index.md), sono la ragione per cui in questo corso il test resta una lettura.

## Esercizi: prima prova, poi apri la soluzione {: #esercizi }

Gli esercizi 1–5 riguardano la prima lezione, gli esercizi 6–10 la seconda. Per i conti con la normale usa la tabella di $\Phi$ della Settimana 6; per quelli con il bootstrap, se vuoi controllare i numeri, modifica uno dei tre script.

### Esercizio 1 — Quanti studenti? {: #esercizio-1 }
Nel sondaggio sullo spostamento della lezione, supponiamo di sapere che la vera deviazione standard di una risposta è $\sigma=0{,}4$. (a) Quanti studenti avremmo dovuto interpellare perché la frazione di sì cadesse entro 0,05 dal valore vero con probabilità del 95%? (b) E entro 0,025? (c) Che cosa dice il risultato sulla «tassa della radice»?

??? esempio-svolto "Soluzione ragionata"
    (a) Serve $P(|\bar X_n-p|<0{,}05)=0{,}95$. Standardizzando, $2\Phi(0{,}05\sqrt n/0{,}4)-1=0{,}95$, cioè $0{,}125\sqrt n=1{,}96$, $\sqrt n=15{,}68$, $n=245{,}9$: servono 246 studenti. (b) Con $\varepsilon=0{,}025$: $n\ge(1{,}96\cdot0{,}4/0{,}025)^2=983{,}4$, cioè 984. (c) Dimezzare l’errore ammesso quadruplica il numero di risposte necessarie, perché la precisione cresce come $\sqrt n$. Nota: $\sigma=0{,}4$ corrisponde a $p(1-p)=0{,}16$, cioè $p=0{,}2$ oppure $p=0{,}8$; il valore più prudente sarebbe $\sigma=0{,}5$, il massimo possibile per una variabile bernoulliana, che darebbe 385 studenti.

### Esercizio 2 — Parametro, stimatore o stima? {: #esercizio-2 }
Per ciascuno dei numeri seguenti, di’ se è un parametro, il valore di una stima, o nessuno dei due, e indica a quale popolazione si riferisce. (a) La frazione di tutti gli studenti del corso che preferiscono spostare la lezione. (b) 116,4, la media dell’indice delle case dal 1975 al 2000, usata per giudicare il 2006. (c) 0,51, la correlazione tra le altezze di 1078 padri e figli. (d) La deviazione standard mensile dei rendimenti che la strategia dichiarata da Madoff avrebbe dovuto avere. (e) Il numero 34 delle risposte al sondaggio.

??? esempio-svolto "Soluzione ragionata"
    (a) È un parametro, $p$: fisso e sconosciuto, riguarda la popolazione degli studenti del corso. (b) È una stima della media $\mu$ della distribuzione da cui, secondo l’ipotesi di Pellegrini, verrebbero i valori «normali» dell’indice; vale solo se gli anni sono un campione di una stessa distribuzione, e abbiamo visto che per i livelli l’ipotesi è discutibile. (c) È una stima, $r$, della correlazione $\rho$ nella popolazione delle famiglie inglesi di quegli anni. (d) È un parametro di un modello, la deviazione standard della distribuzione dei rendimenti della strategia; Bernard e Boyle lo hanno calcolato simulando quel modello, e vale circa il 3,1% al mese. (e) Non è né un parametro né una stima: è la dimensione del campione, una scelta di chi raccoglie i dati.

### Esercizio 3 — Il divisore, con un dado a tre facce {: #esercizio-3 }
Un dado a tre facce dà 1, 2 o 3 con la stessa probabilità. (a) Calcola la media $\mu$ e la varianza $\sigma^2$. (b) Elenca i nove campioni possibili di dimensione $n=2$ e, per ciascuno, la somma dei quadrati degli scarti dalla media del campione. (c) Verifica che la media della somma dei quadrati, divisa per $n-1=1$, è $\sigma^2$, e che divisa per $n=2$ è $\sigma^2/2$.

??? esempio-svolto "Soluzione ragionata"
    (a) $\mu=2$ e $\sigma^2=\frac13\big((1-2)^2+0+(3-2)^2\big)=\frac23$. (b) Per un campione $(a,b)$ la media è $(a+b)/2$ e gli scarti sono $\pm(a-b)/2$, quindi la somma dei quadrati è $2\cdot\big((a-b)/2\big)^2=(a-b)^2/2$. I tre campioni con due valori uguali danno 0; i quattro con valori che differiscono di 1, cioè $(1,2)$, $(2,1)$, $(2,3)$, $(3,2)$, danno $1/2$; i due con valori 1 e 3 danno $4/2=2$. (c) La media della somma dei quadrati è $\frac19(3\cdot0+4\cdot\frac12+2\cdot2)=\frac19\cdot6=\frac23=\sigma^2$, e dividere per $n-1=1$ la lascia così: lo stimatore $S^2$ è corretto. Dividendo per $n=2$ si ottiene $\frac13=\sigma^2/2$: lo stimatore con il divisore $n$ sbaglia per difetto, del fattore $(n-1)/n=1/2$.

### Esercizio 4 — Due fabbriche, un televisore {: #esercizio-4 }
Alla fine degli anni Settanta la Sony produceva lo stesso televisore in Giappone e a San Diego, in California, con una tolleranza di ±5 unità sulla densità del colore. Un televisore riceveva il voto A se cadeva entro un terzo della tolleranza dal valore obiettivo, cioè entro ±5/3. Su 1000 televisori per fabbrica (dati ricostruiti, perché le misure originali non sono pubbliche), il voto A è andato a 683 televisori giapponesi e a 337 americani. (a) Calcola le due proporzioni stimate e i loro errori standard. (b) Se gli scostamenti giapponesi fossero normali con media 0 e deviazione standard 5/3, quale sarebbe la probabilità del voto A? E se quelli americani fossero uniformi tra −5 e 5? (c) Le stime sono compatibili con questi due modelli? (d) In Giappone 3 televisori su 1000 erano fuori tolleranza, a San Diego nessuno. Calcola l’errore standard della prima proporzione e commenta.

??? esempio-svolto "Soluzione ragionata"
    (a) In Giappone i dati sono 683 uni e 317 zeri, quindi $\hat p_{\text{G}}=0{,}683$. Come per il sondaggio, $s^2=(683\cdot0{,}317^2+317\cdot0{,}683^2)/999\approx0{,}217$, cioè $s\approx0{,}466$, e $\operatorname{SE}=0{,}466/\sqrt{1000}\approx0{,}015$. A San Diego $\hat p_{\text{SD}}=0{,}337$, e con lo stesso conto $s\approx0{,}473$ e $\operatorname{SE}\approx0{,}015$. (b) Per la normale, entro ±5/3 vuol dire entro una deviazione standard: $\Phi(1)-\Phi(-1)\approx0{,}683$. Per l’uniforme su un intervallo largo 10, l’intervallo $[-5/3;\;5/3]$ è largo $10/3$, quindi la probabilità è $1/3\approx0{,}333$. (c) Sì: 0,683 coincide con il modello normale, e 0,337 dista da 0,333 meno di un terzo di errore standard. (d) Con 3 uni e 997 zeri, $s^2=(3\cdot0{,}997^2+997\cdot0{,}003^2)/999\approx0{,}0030$, cioè $s\approx0{,}055$, e $\operatorname{SE}=0{,}055/\sqrt{1000}\approx0{,}0017$, quindi la proporzione è $0{,}3\%\pm0{,}17\%$: compatibile con lo 0,27% che una normale lascia fuori da ±3 deviazioni standard. San Diego non aveva televisori fuori tolleranza perché li eliminava o li ritarava a mano; ma metà dei suoi televisori era lontana dal centro, e i clienti preferivano quelli giapponesi. Il numero dei pezzi fuori tolleranza e la variabilità del processo raccontano due storie diverse.

### Esercizio 5 — La crescita delle case, con l’errore standard {: #esercizio-5 }
Dal 1976 al 2000 i 25 tassi di crescita annua dell’indice reale delle case hanno media 0,96 punti percentuali e deviazione standard campionaria 3,54. (a) Calcola l’errore standard della crescita media e l’intervallo al 95%, sapendo che con 25 dati il valore critico della distribuzione $t$ per il 95% è circa 2,06. (b) La crescita media dal 2001 al 2005 è stata di 7,4 punti all’anno: a quanti errori standard dista dalla media 1976–2000? (c) La correlazione tra il tasso di un anno e quello del successivo è 0,68. Che cosa vuol dire per l’errore standard calcolato in (a)?

??? esempio-svolto "Soluzione ragionata"
    (a) $\operatorname{SE}=3{,}54/\sqrt{25}=0{,}708$; l’intervallo è $0{,}96\pm2{,}06\cdot0{,}708=0{,}96\pm1{,}46$, cioè circa $[-0{,}50;\;2{,}42]$ punti all’anno. Il valore 1,4% di Zuckerman, calcolato con un altro indice, ci sta dentro. (b) $(7{,}4-0{,}96)/0{,}708\approx9{,}1$ errori standard. (c) Gli anni non sono indipendenti: un anno di crescita forte tende a essere seguito da un altro. La formula $s/\sqrt n$ suppone l’indipendenza, e con dati correlati positivamente sottostima l’incertezza, come aveva avvertito Gosset: l’errore standard vero è più grande di 0,71, e il «9» va preso come un ordine di grandezza. La conclusione qualitativa, cioè che dopo il 2000 la crescita era fuori dalla storia, resta.

### Esercizio 6 — Il bootstrap a mano {: #esercizio-6 }
Il campione è formato da due valori, 2 e 8. (a) Elenca tutti i campioni bootstrap di dimensione 2, con la loro probabilità, e la media di ciascuno. (b) Calcola l’errore standard bootstrap della media e confrontalo con $s/\sqrt n$. (c) Che cosa succede alla distribuzione bootstrap della mediana?

??? esempio-svolto "Soluzione ragionata"
    (a) I campioni bootstrap sono $(2,2)$, $(2,8)$, $(8,2)$, $(8,8)$, ciascuno con probabilità $1/4$, con medie 2, 5, 5, 8. (b) La distribuzione bootstrap della media dà probabilità $1/4$ a 2, $1/2$ a 5 e $1/4$ a 8: ha media 5 e varianza $\frac14\cdot9+\frac12\cdot0+\frac14\cdot9=4{,}5$, quindi l’errore standard bootstrap è $\sqrt{4{,}5}\approx2{,}12$. Con la formula, $s^2=\big((2-5)^2+(8-5)^2\big)/1=18$, e $s/\sqrt2=\sqrt9=3$. La differenza è grande perché con $n=2$ il fattore $(n-1)/n$ pesa: la distribuzione empirica ha varianza $18/2=9$ e non 18, e $\sqrt{9/2}\approx2{,}12$. Con due dati nessuno dei due numeri merita molta fiducia. (c) Con due valori la mediana coincide con la media, quindi ha la stessa distribuzione bootstrap.

### Esercizio 7 — La procedura, a parole {: #esercizio-7 }
Un servizio ha registrato 500 tempi di risposta indipendenti. Descrivi, passo per passo e senza formule, la procedura bootstrap che dà un intervallo di confidenza al 95% per il **percentile 90** dei tempi, cioè il valore sotto cui cade il 90% delle risposte. Poi spiega perché per il percentile 99,9 la stessa procedura sarebbe poco affidabile.

??? esempio-svolto "Soluzione ragionata"
    Si calcola il percentile 90 dei 500 tempi: è la stima. Poi si ripete diecimila volte questa operazione: si estraggono dai 500 tempi, a caso e con reinserimento, 500 valori, e si calcola il percentile 90 di questo campione bootstrap, conservandolo. Si ordinano le diecimila repliche e si prendono i valori che lasciano sotto di sé il 2,5% e il 97,5% delle repliche: sono gli estremi dell’intervallo al 95%. La deviazione standard delle repliche è l’errore standard bootstrap della stima. Per il percentile 99,9 il campione contiene, sopra quel livello, soltanto mezzo valore in media: la stima dipende da uno o due tempi estremi, e il bootstrap, che non può produrre valori più grandi del massimo osservato, si comporta come per il massimo, cioè male. Per stimare code così lontane servono molti più dati.

### Esercizio 8 — Leggere il 95% {: #esercizio-8 }
Un articolo riporta: «la latenza mediana del servizio è 51 ms, con intervallo di confidenza al 95% $[44;\;61]$ ms, ottenuto con il bootstrap». Per ciascuna frase di’ se è corretta. (a) «Il 95% delle richieste ha latenza tra 44 e 61 ms.» (b) «La procedura usata produce, in circa il 95% dei campioni, un intervallo che contiene la latenza mediana vera.» (c) «La probabilità che la latenza mediana vera sia tra 44 e 61 ms è 0,95.» (d) «Se raccogliessimo quattro volte più richieste, ci aspetteremmo un intervallo largo circa la metà.»

??? esempio-svolto "Soluzione ragionata"
    (a) Sbagliata: l’intervallo riguarda la mediana, non le singole richieste, che sono molto più disperse. (b) Corretta: è la lettura frequentista. (c) Sbagliata nella lettura frequentista, perché la mediana vera è un numero fisso; diventerebbe corretta per un intervallo di credibilità, calcolato da una distribuzione a posteriori. (d) Corretta, in modo approssimato: l’incertezza di una mediana, come quella di una media, scende circa come $1/\sqrt n$, e $\sqrt4=2$.

### Esercizio 9 — Ricampionare i mesi, non le serie {: #esercizio-9 }
Nel bootstrap della correlazione tra il fondo di Madoff e il mercato abbiamo ricampionato i mesi, cioè le coppie di rendimenti dello stesso mese. Un collega propone di ricampionare in modo indipendente i 215 rendimenti del fondo e i 215 del mercato. (a) Che cosa otterrebbe come correlazione media delle repliche? (b) Per quale domanda, diversa dalla nostra, il suo procedimento sarebbe invece sensato?

??? esempio-svolto "Soluzione ragionata"
    (a) Ricampionando le due serie separatamente, il mese $i$ del fondo verrebbe abbinato a un mese a caso del mercato: le coppie non avrebbero più alcun legame, e le repliche della correlazione si distribuirebbero attorno a 0, con deviazione standard circa $1/\sqrt{215}\approx0{,}07$. Avrebbe distrutto proprio la correlazione che voleva misurare. (b) È l’idea del test di permutazione della Lettura B: se l’ipotesi fosse che fondo e mercato non hanno alcun legame, rimescolare gli abbinamenti mostrerebbe quali correlazioni si ottengono per caso. Il valore osservato, 0,35, sta a circa cinque deviazioni standard da 0: un legame con il mercato c’è, ma è molto più debole di quello che la strategia richiede.

### Esercizio 10 — Il bootstrap del massimo {: #esercizio-10 }
Un campione ha $n$ valori tutti diversi. (a) Qual è la probabilità che un campione bootstrap non contenga il valore più grande del campione? Calcolala per $n=12$ e per $n$ molto grande. (b) Che cosa vuol dire per la distribuzione bootstrap del massimo? (c) Perché lo stesso problema non si presenta per la media?

??? esempio-svolto "Soluzione ragionata"
    (a) Ogni estrazione manca il massimo con probabilità $(n-1)/n$, e le $n$ estrazioni sono indipendenti, quindi la probabilità è $\big(1-1/n\big)^n$: per $n=12$ vale $(11/12)^{12}\approx0{,}35$, e per $n$ grande tende a $e^{-1}\approx0{,}37$, come nella [Settimana 5](../settimana_05/index.md#numero-e). (b) In circa due campioni bootstrap su tre il massimo del campione bootstrap coincide con il massimo del campione, e non lo supera mai: la distribuzione bootstrap è una grossa barra sul valore osservato più qualche valore più piccolo, e non dice nulla su quanto il massimo vero della popolazione possa superare quello osservato. (c) La media dipende da tutti i valori, e togliere o ripetere un singolo valore la sposta di poco; il massimo dipende da un solo valore, quello che il bootstrap non può mai superare.

## Errori da evitare {: #errori }

Il primo gruppo di errori riguarda le parole. Il parametro è un numero della popolazione, fisso e sconosciuto; la stima è un numero calcolato sul campione, che cambierebbe con un altro campione. Scrivere «$p=0{,}765$» invece di «$\hat p=0{,}765$» confonde le due cose e fa dimenticare che la stima ha un errore. Allo stesso modo la deviazione standard dei dati, $s$, e l’errore standard della media, $s/\sqrt n$, sono due numeri diversi: il primo dice quanto variano i singoli dati, il secondo quanto è incerta la loro media. Con mille tempi di risposta $s$ resta grande, mentre l’errore standard diventa piccolo. La varianza di una risposta del sondaggio e l’errore standard della stima della varianza sono, di nuovo, due cose diverse.

Il secondo gruppo riguarda i conti. La varianza campionaria si divide per $n-1$, non per $n$, e in Python `np.var` e `np.std` vogliono `ddof=1`. L’errore standard scende come $1/\sqrt n$: per dimezzarlo servono quattro volte più dati, non il doppio. Il valore 1,96 corrisponde a $\Phi(z)=0{,}975$, perché un intervallo simmetrico al 95% lascia fuori il 2,5% da ciascuna parte; con pochi dati e la $s$ al posto della $\sigma$, 1,96 è troppo poco, come scoprì Gosset. Nel bootstrap i campioni bootstrap si estraggono con reinserimento e hanno la stessa dimensione del campione; per due serie legate, come fondo e mercato, si ricampionano le coppie e non le serie separatamente.

Il terzo gruppo riguarda le ipotesi. Tutte le formule e le procedure della settimana suppongono un campione i.i.d. Una serie storica non lo è quasi mai nei suoi livelli, come i prezzi delle case o il valore di un indice, e lo è spesso, ma non sempre, nelle sue variazioni; quando i dati vicini si somigliano, l’errore standard e il bootstrap che ricampiona i singoli dati danno un’incertezza troppo piccola. Con pochi dati, o con proporzioni vicine a 0 o a 1, l’intervallo con l’errore standard può coprire molto meno del livello dichiarato, e il bootstrap non può inventare le code che il campione non mostra. Il bootstrap non va usato per il massimo né per percentili estremi senza moltissimi dati.

L’ultimo gruppo riguarda la lettura dei risultati. Un intervallo di confidenza al 95% non contiene il 95% dei dati, e non contiene il parametro con probabilità 0,95: il 95% riguarda la procedura. La frase sulla probabilità del parametro è giusta soltanto per un intervallo di credibilità bayesiano, che richiede una distribuzione a priori. Infine, un dato fuori dalla storia, come le case del 2006, dice che il processo è cambiato rispetto al periodo usato per le stime, non che tornerà come prima: per prevedere il futuro serve un modello del futuro, non soltanto del passato.

## Riepilogo per lo studio {: #riepilogo }

La statistica fa il viaggio inverso della probabilità: dai dati al modello. La **popolazione** è descritta da una distribuzione $F$; un **campione** è un elenco di variabili $X_1,\dots,X_n$ i.i.d. con distribuzione $F$, e i suoi **valori osservati** si scrivono $x_1,\dots,x_n$. Una serie storica è un campione soltanto se possiamo pensare che ogni valore venga dalla stessa distribuzione, indipendentemente dagli altri: spesso lo sono le variazioni, quasi mai i livelli. Un **parametro** è un numero della popolazione, fisso e sconosciuto ($p$, $\mu$, $\sigma^2$, $\rho$); una **statistica**, o **stimatore**, è una funzione del campione, quindi una variabile aleatoria, che cambia da un campione all’altro; una **stima** è il valore dello stimatore sui dati osservati, come $\hat p=0{,}765$, $\hat\lambda=0{,}61$, $r=0{,}51$. Le stime ballano da un campione all’altro: la deviazione standard dello stimatore è la distanza tipica tra stima e parametro, e per la media campionaria vale $\sigma/\sqrt n$.

Uno stimatore è **corretto** se il suo valore atteso è il parametro. La media campionaria è corretta per $\mu$; la **varianza campionaria** $S^2=\frac1{n-1}\sum(X_i-\bar X_n)^2$ è corretta per $\sigma^2$, e il divisore $n-1$ compensa il fatto che gli scarti sono misurati dalla media del campione, che sta in mezzo ai dati. Con $\sigma$ nota, l’**intervallo di confidenza** al livello $1-\alpha$ per $\mu$ è $\bar x\pm z\,\sigma/\sqrt n$, con $\Phi(z)=1-\alpha/2$, e si ricava capovolgendo la frase «$\bar X_n$ cade entro $K$ da $\mu$ con probabilità $1-\alpha$». Con $\sigma$ sconosciuta si mette al suo posto la deviazione standard campionaria $s$ e si usa l’**errore standard** $\operatorname{SE}=s/\sqrt n$, la stima della deviazione standard della media campionaria: è il numero che si scrive dopo il segno $\pm$, e vale anche per una proporzione. Per il sondaggio è circa 0,074, e il risultato è $0{,}76\pm0{,}074$. Ogni stimatore ha un suo errore standard, ma nel corso, senza altre precisazioni, «errore standard» vuol dire quello della media. L’errore standard scende come $1/\sqrt n$. Con $s$ al posto di $\sigma$ la media standardizzata non è più normale, ma segue la distribuzione $t$ di Student, scoperta da Gosset nel 1908: la regola 68–95–99,7 non vale, e il valore critico per il 95% è più grande di 1,96, tanto più quanto meno sono i dati: l’eccesso diminuisce al crescere di $n$. Per il sondaggio, con 34 risposte, il valore critico è circa 2,03 e l’intervallo al 95% è circa $[0{,}61;\;0{,}92]$.

Per le statistiche senza formula comoda c’è il **bootstrap** di Efron (1979): si sostituisce la popolazione con la **distribuzione empirica** del campione, si estraggono molti **campioni bootstrap** di dimensione $n$ con reinserimento, si calcola la statistica su ciascuno e si guarda la distribuzione delle **repliche**. La loro deviazione standard è l’errore standard bootstrap; i loro percentili 2,5% e 97,5% sono gli estremi dell’**intervallo di confidenza al 95% con il metodo dei percentili**. Il bootstrap **parametrico** simula invece da un modello con i parametri stimati; per dati fatti di zeri e di uni i due coincidono. Con il bootstrap la varianza del sondaggio è $0{,}185\pm0{,}04$, la latenza media di dodici richieste ha un intervallo asimmetrico, e i 215 mesi di Madoff danno intervalli per la deviazione standard, $[0{,}63;\;0{,}78]\%$, e per la correlazione, $[0{,}22;\;0{,}46]$, che escludono la strategia dichiarata.

Nella lettura **frequentista** il parametro è fisso e il 95% riguarda la procedura: ripetendola, il 95% degli intervalli contiene il valore vero. Nella lettura **bayesiana** il parametro ha una distribuzione a posteriori, e l’**intervallo di credibilità** al 95% lo contiene con probabilità 0,95, dati i dati. Il bootstrap e l’errore standard **garantiscono** una misura dell’incertezza dovuta al campionamento per campioni i.i.d. abbastanza grandi e statistiche non estreme; **non garantiscono** nulla per dati dipendenti, per campioni troppo piccoli, per il massimo, e non sanno distinguere dati veri da dati falsi.

!!! tip "Prova a raccontarlo senza il formulario"
    Spiega a un compagno, con la figura delle case di Pellegrini, perché il 2006 sembra fuori dalla storia e quali due ipotesi servono per dirlo. Mostragli con la moneta lanciata due volte perché la varianza di un campione si divide per $n-1$. Calcola con lui l’errore standard del sondaggio dei 34 studenti e l’intervallo al 95%, e spiegagli perché, con $s$ al posto di $\sigma$, il valore critico non è più 1,96 ma viene dalla distribuzione $t$ di Student. Poi descrivigli, a passi, il bootstrap delle dodici latenze, e spiegagli perché per la correlazione di Madoff si ricampionano i mesi e non le due serie. Infine rispondi alla domanda d’esame: che cosa vuol dire «intervallo di confidenza al 95%», e in che cosa è diverso da un intervallo di credibilità? Se sai anche dire perché l’errore standard delle case è troppo ottimista, la settimana è tua.

## Riferimenti e letture {: #riferimenti }

La dispensa adatta alcuni testi presenti nella bibliografia. Le citazioni storiche sono tradotte dall’inglese; le fonti sono letture facoltative.

- **Chris Piech**, *Probability for Computer Scientists*, materiale del corso Stanford CS109, capitoli sul campionamento e sul bootstrap: [testo online](https://chrispiech.github.io/probabilityForComputerScientists/en/). Da qui vengono la descrizione del campione come elenco di variabili i.i.d., la dimostrazione della correttezza della varianza campionaria e l’impostazione del bootstrap.
- **Michael Baron**, *Probability and Statistics for Computer Scientists*, 2ª ed., CRC Press, 2014, capp. 8–9 (statistica descrittiva, stimatori, intervalli di confidenza). [Scheda dell’editore](https://doi.org/10.1201/b14800).
- **Stefania Boffa**, note del corso di probabilità dell’Università dell’Insubria: stime, stimatori e intervalli.
- **Student (W. S. Gosset)**, «The probable error of a mean», *Biometrika* 6 (1908), pp. 1–25: la citazione sull’errore crescente della deviazione standard (p. 1), la correlazione positiva degli esperimenti successivi (p. 2), i 3000 cartoncini e i 750 campioni di quattro (sez. VI), i dati dei sonniferi e le probabilità «666 contro uno» (sez. IX). [Trascrizione dell’Università di York](https://www.york.ac.uk/depts/maths/histstat/student.pdf); [DOI](https://doi.org/10.1093/biomet/6.1.1).
- **Student (W. S. Gosset)**, «On the error of counting with a haemacytometer», *Biometrika* 5 (1907), pp. 351–360: il conteggio del lievito e la distribuzione di Poisson. [DOI](https://doi.org/10.1093/biomet/5.3.351).
- **Bradley Efron**, «Bootstrap methods: another look at the jackknife», *The Annals of Statistics* 7 (1979), n. 1, pp. 1–26. [Articolo su Project Euclid](https://doi.org/10.1214/aos/1176344552).
- **Jerzy Neyman**, «Outline of a theory of statistical estimation based on the classical theory of probability», *Philosophical Transactions of the Royal Society A* 236 (1937), pp. 333–380: la teoria degli intervalli di confidenza. [DOI](https://doi.org/10.1098/rsta.1937.0005).
- **Karl Pearson e Alice Lee**, «On the laws of inheritance in man. I. Inheritance of physical characters», *Biometrika* 2 (1903), pp. 357–462: le 1078 coppie di padri e figli. [DOI](https://doi.org/10.1093/biomet/2.4.357). I dati sono distribuiti come tabella di frequenze nel pacchetto R *HistData* (`PearsonLee`).
- **Kristopher Gerardi, Christopher Foote e Paul Willen**, «Reasonable people did disagree: optimism and pessimism about the U.S. housing market before the crash», Federal Reserve Bank of Boston, *Public Policy Discussion Paper* 10-5, 2010, p. 2, che cita G. Zuckerman, *The Greatest Trade Ever*, Broadway Books, 2009, pp. 107–108. [Testo](https://www.bostonfed.org/economic/ppdp/2010/ppdp1005.pdf).
- **Robert J. Shiller**, dati sui prezzi reali delle case negli Stati Uniti dal 1890, aggiornati dall’autore: [pagina dei dati](http://www.econ.yale.edu/~shiller/data.htm).
- **Carole Bernard e Phelim Boyle**, «Mr. Madoff’s amazing returns: an analysis of the split-strike conversion strategy», *The Journal of Derivatives* 17 (2009), n. 1, pp. 62–76: i 215 rendimenti mensili di Fairfield Sentry, la volatilità simulata della strategia (10,7% all’anno) e la correlazione minima con l’indice (0,73). [Testo](https://sfu.ca/~poitras/JD_Madoff_09.pdf).
- **Harry Markopolos**, *No One Would Listen*, Wiley, 2010: il racconto delle segnalazioni all’autorità di vigilanza.
- **Leo Breiman**, «Bagging predictors», *Machine Learning* 24 (1996), pp. 123–140: il bootstrap nell’apprendimento automatico. [DOI](https://doi.org/10.1007/BF00058655).
- **Ronald A. Fisher**, *The Design of Experiments*, Oliver and Boyd, 1935, cap. III: il confronto con tutti i rimescolamenti possibili.
- Dati di borsa (indici S&P 500 e S&P 100) da Yahoo Finance; notti trascorse nelle strutture turistiche italiane da Eurostat (`tour_occ_nim`). I dati dei televisori Sony sono ricostruiti in modo da riprodurre la forma delle due distribuzioni descritta da M. S. Phadke, *Quality Engineering Using Robust Design*, Prentice Hall, 1989, cap. 2; le dodici latenze dell’Atto V sono inventate per l’esempio.
