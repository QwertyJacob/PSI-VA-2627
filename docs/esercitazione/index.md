---
description: Esercitazione sul secondo round dell'esame orale. Otto domande che usano gli strumenti delle dieci settimane, con soluzioni guidate da scoprire un passo alla volta, altre strade, domande bonus e risposta attesa.
---

[:material-presentation: Apri le slide dell'esercitazione](slides/index.html){ .md-button .md-button--primary target="_blank" }

# Esercitazione: otto domande del secondo round

Questa pagina raccoglie otto domande nello stile del secondo round dell'esame orale. Ogni domanda parte da una situazione informatica e usa gli strumenti di una o più settimane, dalla 1 alla 10. Nessuna domanda copre tutto il corso, ma prese insieme toccano tutte e dieci le settimane. Le domande dalla 6 alla 8 riprendono, adattate, parti di esercizi degli esami scritti degli anni passati.

## Come lavorare {: #come-lavorare }

All'esame, nel secondo round, hai 2 minuti per leggere la domanda e scrivere una scaletta, poi 2 minuti e mezzo per rispondere a voce. La risposta contiene sempre due elementi:

1. **Modello**: che cosa è aleatorio, quale evento, variabile o distribuzione usi, e con quali ipotesi (indipendenza, equiprobabilità, tasso costante…), dicendo se sono credibili nel caso;
2. **Procedimento**: l'impostazione e il conto, con un risultato anche approssimato, e poi che cosa significa il numero per la decisione.

Prova prima a rispondere senza aiuti, con carta e penna. Se ti blocchi, apri la **soluzione guidata**: ogni clic mostra un solo passo, così puoi fermarti appena hai capito come andare avanti e finire il resto senza aiuto. Dopo la soluzione più comoda trovi, quando ci sono, **altre strade** che arrivano allo stesso risultato con più fatica: servono a confrontare i metodi e a capire perché conviene la prima. Ogni domanda ha poi una **domanda bonus**, con la sua soluzione guidata.

!!! info "Che cosa significa «risposta attesa»"
    In fondo a ogni domanda trovi la risposta attesa, chiusa: si apre con un clic sul titolo. Contiene le idee che una risposta corretta all'esame deve toccare, divise in modello e procedimento, ed è molto più breve della soluzione guidata, perché all'orale non serve raccontare ogni passaggio. «Attesa» non significa che devi usare quelle parole né quell'ordine: conta che le idee ci siano e che siano giuste.

## 1 · Il test che passa tre volte {: #test }

!!! question psi-enunciato "Domanda"
    Un test automatico instabile fallisce in metà delle esecuzioni, indipendentemente dalle altre. Dopo una modifica al codice il test passa 3 volte di fila, e un collega conclude che la modifica lo ha sicuramente sistemato. Se il test non fosse stato sistemato, con quale probabilità passerebbe 3 volte di fila? Il collega ha ragione?

### Soluzione guidata {: #test-soluzione }

<div class="psi-passi" markdown="1">

<div class="psi-passo" markdown="1">
La domanda chiede di ragionare come se la modifica non fosse servita a niente. Allora il test è instabile come prima: ogni esecuzione passa con probabilità $1/2$ e fallisce con probabilità $1/2$.
</div>

<div class="psi-passo" markdown="1">
Ogni esecuzione è una prova con due esiti: il test passa o fallisce. Il testo dice che le esecuzioni sono indipendenti, cioè che il risultato di una non cambia la probabilità delle altre. Nella realtà è un'ipotesi da controllare: non vale se le esecuzioni hanno una causa di fallimento comune, per esempio la macchina dei test sovraccarica per tutte e tre.
</div>

<div class="psi-passo" markdown="1">
«Passa 3 volte di fila» vuol dire che passa la prima esecuzione, **e** passa la seconda, **e** passa la terza. È l'intersezione di tre eventi indipendenti: per la regola del prodotto, la sua probabilità è il prodotto delle tre probabilità.
</div>

<div class="psi-passo" markdown="1">
Per la regola del prodotto:

$$
P(\text{3 passaggi di fila})=\frac12\cdot\frac12\cdot\frac12=\frac18 .
$$

In frequenze: su 8 modifiche che non sistemano niente, in media una fa passare il test 3 volte di fila per puro caso.
</div>

<div class="psi-passo" markdown="1">
Lo stesso numero si ottiene con la distribuzione geometrica. Chiamiamo $X$ il numero dell'esecuzione in cui il test fallisce per la prima volta. Nella distribuzione geometrica il «successo» è l'evento che aspettiamo, qui il fallimento del test, che capita a ogni esecuzione con probabilità $p=1/2$. Tre passaggi di fila vogliono dire che il primo fallimento arriva dopo la terza esecuzione, cioè $X>3$:

$$
P(X>3)=(1-p)^3=\left(\frac12\right)^3=\frac18 .
$$
</div>

<div class="psi-passo" markdown="1">
Il collega sbaglia. Tre passaggi di fila sono compatibili con una modifica che ha sistemato il test, ma capitano una volta su otto anche quando la modifica non è servita a niente: non bastano per dire «sicuramente». Per esserne più sicuri servono più esecuzioni: con 10 passaggi di fila, per un test non sistemato, la probabilità scende a $(1/2)^{10}=1/1024$, circa una su mille.
</div>

</div>

### Altre strade {: #test-altre }

Arrivano allo stesso numero con più lavoro. Guardale dopo aver finito la soluzione guidata.

#### Elencare tutti gli esiti {: #test-esiti }

<div class="psi-passi" markdown="1">

<div class="psi-passo" markdown="1">
Con tre esecuzioni gli esiti sono $2^3=8$: PPP, PPF, PFP, PFF, FPP, FPF, FFP e FFF, dove P vuol dire «passa» e F «fallisce».
</div>

<div class="psi-passo" markdown="1">
Gli esiti sono equiprobabili: per la regola del prodotto ogni sequenza ha probabilità $\frac12\cdot\frac12\cdot\frac12=\frac18$. Un solo esito è favorevole, PPP, quindi la probabilità è $1/8$.
</div>

<div class="psi-passo" markdown="1">
Il risultato è lo stesso, ma con 10 esecuzioni gli esiti sarebbero 1024: elencarli non si può, mentre il prodotto si scrive in una riga.
</div>

</div>

#### Sommare la PMF della distribuzione geometrica {: #test-pmf }

<div class="psi-passi" markdown="1">

<div class="psi-passo" markdown="1">
Il contrario di «3 passaggi di fila» è «almeno un fallimento nelle prime tre esecuzioni», cioè $X\le3$. Lo calcoliamo sommando la PMF $P(X=k)=(1-p)^{k-1}p$:

$$
P(X\le3)=\frac12+\frac14+\frac18=\frac78 .
$$
</div>

<div class="psi-passo" markdown="1">
Passando al complementare, $P(X>3)=1-\dfrac78=\dfrac18$.
</div>

<div class="psi-passo" markdown="1">
Questa strada è meno comoda: tre termini da sommare invece di uno, per arrivare alla formula della coda, $(1-p)^k$, che conviene usare subito.
</div>

</div>

### Domanda bonus {: #test-bonus }

!!! question psi-enunciato "Bonus"
    Prima delle esecuzioni il team pensava che la modifica avesse sistemato il test con probabilità 1/2, e un test sistemato non fallisce mai. Dopo le 3 esecuzioni, con quale probabilità il test è sistemato?

<div class="psi-passi" markdown="1">

<div class="psi-passo" markdown="1">
Le ipotesi sono due: $S$, «la modifica ha sistemato il test», e il suo complementare $\bar S$. Le probabilità a priori sono $P(S)=P(\bar S)=1/2$. L'evidenza è l'evento $E$, «3 passaggi di fila».
</div>

<div class="psi-passo" markdown="1">
Un test sistemato non fallisce mai, quindi $P(E\mid S)=1$. Per un test non sistemato è il conto della domanda: $P(E\mid\bar S)=1/8$.
</div>

<div class="psi-passo" markdown="1">
Immagina 16 modifiche come questa. In 8 il test è sistemato, e passa 3 volte di fila in tutti e 8 i casi. Nelle altre 8 il test non è sistemato, e passa 3 volte di fila in $8\cdot\frac18=1$ caso. In tutto, i casi con 3 passaggi di fila sono $8+1=9$.
</div>

<div class="psi-passo" markdown="1">
Per il teorema di Bayes, tra i 9 casi in cui si osserva l'evidenza, il test è sistemato in 8:

$$
P(S\mid E)=\frac89\approx0{,}89 .
$$
</div>

<div class="psi-passo" markdown="1">
Le 3 esecuzioni hanno fatto salire la probabilità da $1/2$ a $8/9$: sono un buon indizio, ma non una certezza. Il collega ha motivo di essere più fiducioso, non di dire «sicuramente». Il risultato dipende anche dalla probabilità a priori: se all'inizio il team fosse stato meno ottimista, la probabilità finale sarebbe più bassa.
</div>

</div>

#### Un'altra strada per il bonus: le formule di Bayes e della probabilità totale {: #test-bonus-formule }

<div class="psi-passi" markdown="1">

<div class="psi-passo" markdown="1">
Per il teorema della probabilità totale:

$$
P(E)=P(E\mid S)\,P(S)+P(E\mid\bar S)\,P(\bar S)=1\cdot\frac12+\frac18\cdot\frac12=\frac{9}{16}.
$$
</div>

<div class="psi-passo" markdown="1">
Per il teorema di Bayes:

$$
P(S\mid E)=\frac{P(E\mid S)\,P(S)}{P(E)}=\frac{1/2}{9/16}=\frac89 .
$$
</div>

<div class="psi-passo" markdown="1">
È lo stesso conto dell'albero, scritto con le formule. Con le frazioni dentro le frazioni è più facile sbagliare, mentre le 16 modifiche si contano a mente.
</div>

</div>

??? success "Risposta attesa"
    **Strumenti.** [Indipendenza](../settimana_01/index.md#9-indipendenza-stocastica-e-il-trabocchetto-fondamentale) e [regola del prodotto](../settimana_01/index.md#8-la-regola-del-prodotto-e-la-scomposizione-sequenziale) (Settimana 1), [distribuzione geometrica](../settimana_05/index.md#coda-geometrica) (Settimana 5); nel bonus, il [teorema di Bayes](../settimana_02/index.md#5-il-teorema-di-bayes) (Settimana 2).

    **Modello.** Se il test non è sistemato, ogni esecuzione passa con probabilità 1/2, indipendentemente dalle altre. Il numero di esecuzioni fino al primo fallimento ha quindi distribuzione geometrica con $p=1/2$, e «3 passaggi di fila» vuol dire che questo numero supera 3. L'indipendenza è credibile se le esecuzioni non hanno una causa di fallimento comune, come il carico della macchina che esegue i test.

    **Procedimento.** Per la regola del prodotto, la probabilità è $(1/2)^3=1/8$. Il collega sbaglia: anche senza nessuna modifica, un test su otto passerebbe 3 volte di fila. Il risultato è compatibile con la modifica, ma non la dimostra; per esserne più sicuri servono più esecuzioni.

    **Bonus.** Su 16 modifiche come questa, 8 sistemano il test, che passa sempre; delle altre 8, una sola passa comunque 3 volte di fila. Per il teorema di Bayes la probabilità è $8/9\approx0{,}89$.

## 2 · Tre richieste, tre server {: #server }

!!! question psi-enunciato "Domanda"
    Un load balancer manda 3 richieste a 3 server, scegliendo ogni volta il server a caso, in modo uniforme e indipendente. Il team pensa che sia raro che due richieste finiscano sullo stesso server, perché i server sono tanti quante le richieste. Con quale probabilità le tre richieste vanno a tre server diversi? Il team ha ragione?

### Soluzione guidata {: #server-soluzione }

<div class="psi-passi" markdown="1">

<div class="psi-passo" markdown="1">
Ogni richiesta sceglie uno dei 3 server con probabilità $1/3$, indipendentemente dalle altre. Quindi tutti i modi di assegnare le tre richieste ai server hanno la stessa probabilità. È il modello del problema dei compleanni, con 3 server al posto dei giorni e 3 richieste al posto delle persone.
</div>

<div class="psi-passo" markdown="1">
Il team parla di «due richieste sullo stesso server», la domanda di «tre server diversi». I due eventi sono complementari: «almeno due richieste sullo stesso server» è il contrario di «tre server tutti diversi». Come nei compleanni, conviene calcolare «tutti diversi» e poi passare al complementare.
</div>

<div class="psi-passo" markdown="1">
La prima richiesta va dove capita: nessun vincolo. La seconda deve evitare il server della prima: le restano 2 server buoni su 3, con probabilità $2/3$. La terza deve evitare i due server già occupati: le resta 1 server su 3, con probabilità $1/3$.
</div>

<div class="psi-passo" markdown="1">
Per la regola del prodotto, in cui ogni fattore è la probabilità condizionata a quello che è successo alle richieste precedenti:

$$
P(\text{tre server diversi})=1\cdot\frac23\cdot\frac13=\frac29\approx0{,}22 .
$$
</div>

<div class="psi-passo" markdown="1">
Passando al complementare:

$$
P(\text{almeno due richieste sullo stesso server})=1-\frac29=\frac79\approx0{,}78 .
$$
</div>

<div class="psi-passo" markdown="1">
Il team sbaglia: due richieste sullo stesso server non sono rare, capitano quasi 4 volte su 5. Il team confronta il numero dei server con il numero delle richieste, ma le coincidenze nascono dalle **coppie** di richieste. Le coppie sono 3, cioè (1, 2), (1, 3) e (2, 3), e basta che coincida una sola di loro. Perché i server siano tutti diversi, invece, devono andare bene tutte e tre le coppie.
</div>

</div>

### Altre strade {: #server-altre }

#### Casi favorevoli su casi possibili {: #server-casi }

<div class="psi-passi" markdown="1">

<div class="psi-passo" markdown="1">
Ogni richiesta ha 3 scelte, quindi le assegnazioni sono $3\cdot3\cdot3=27$, tutte equiprobabili.
</div>

<div class="psi-passo" markdown="1">
Per avere tre server diversi, la prima richiesta ha 3 server a disposizione, la seconda 2 e la terza 1: le assegnazioni favorevoli sono $3\cdot2\cdot1=6$. Quindi $P(\text{tre server diversi})=6/27=2/9$, e con il complementare si ritrova $7/9$.
</div>

<div class="psi-passo" markdown="1">
Qui è comoda quanto la prima strada: è lo stesso prodotto, con il numeratore e il denominatore scritti per intero. Con 365 «server», come nei compleanni, i numeri diventerebbero enormi, mentre il prodotto delle probabilità condizionate resta leggibile.
</div>

</div>

#### Contare le coincidenze senza il complementare {: #server-diretto }

<div class="psi-passi" markdown="1">

<div class="psi-passo" markdown="1">
«Almeno due richieste sullo stesso server» si divide in due casi incompatibili: esattamente due richieste sullo stesso server, oppure tutte e tre sullo stesso server.
</div>

<div class="psi-passo" markdown="1">
Le assegnazioni con tutte e tre le richieste sullo stesso server sono 3 su 27: tutte sul primo server, tutte sul secondo, tutte sul terzo. La probabilità è $3/27=1/9$.
</div>

<div class="psi-passo" markdown="1">
Per avere esattamente due richieste sullo stesso server si sceglie la richiesta che resta da sola (3 modi), il server della coppia (3 modi) e un server diverso per la richiesta sola (2 modi): $3\cdot3\cdot2=18$ assegnazioni, con probabilità $18/27=2/3$.
</div>

<div class="psi-passo" markdown="1">
I due casi sono incompatibili, quindi le probabilità si sommano: $\dfrac23+\dfrac19=\dfrac79$, lo stesso risultato.
</div>

<div class="psi-passo" markdown="1">
I casi da contare sono due, e il secondo conto è facile da sbagliare. Con più richieste i casi si moltiplicano (due coppie, una terna e una coppia…), mentre l'evento «tutti diversi» resta uno solo.
</div>

</div>

### Domanda bonus {: #server-bonus }

!!! question psi-enunciato "Bonus"
    Qual è il numero medio di coppie di richieste che finiscono sullo stesso server?

<div class="psi-passi" markdown="1">

<div class="psi-passo" markdown="1">
Le coppie di richieste sono $\binom32=3$: (1, 2), (1, 3) e (2, 3). Chiamiamo $K$ il numero di coppie che finiscono sullo stesso server.
</div>

<div class="psi-passo" markdown="1">
Scriviamo $K=I_{12}+I_{13}+I_{23}$, dove $I_{12}$ vale 1 se le richieste 1 e 2 finiscono sullo stesso server e 0 altrimenti, e lo stesso per le altre due coppie. La somma conta proprio le coppie che coincidono.
</div>

<div class="psi-passo" markdown="1">
La media di un'indicatrice è la probabilità del suo evento. Qualunque server abbia scelto la richiesta 1, la richiesta 2 sceglie lo stesso con probabilità $1/3$, quindi $\mathbb{E}[I_{12}]=1/3$. Lo stesso vale per le altre due coppie.
</div>

<div class="psi-passo" markdown="1">
Per la linearità del valore atteso:

$$
\mathbb{E}[K]=\mathbb{E}[I_{12}]+\mathbb{E}[I_{13}]+\mathbb{E}[I_{23}]=\frac13+\frac13+\frac13=1 .
$$
</div>

<div class="psi-passo" markdown="1">
Le tre indicatrici non sono indipendenti: se la richiesta 1 coincide sia con la 2 sia con la 3, anche la 2 e la 3 coincidono. Non importa, perché la linearità del valore atteso vale anche per variabili dipendenti.
</div>

<div class="psi-passo" markdown="1">
In media c'è una coppia di richieste sullo stesso server: un altro modo di vedere che le coincidenze non sono rare.
</div>

</div>

#### Un'altra strada per il bonus: la distribuzione del numero di coppie {: #server-bonus-pmf }

<div class="psi-passi" markdown="1">

<div class="psi-passo" markdown="1">
$K$ può valere 0, 1 o 3, ma non 2: se due coppie coincidono, coincide anche la terza.
</div>

<div class="psi-passo" markdown="1">
Dai conti delle altre strade: $P(K=0)=2/9$ (tre server diversi), $P(K=1)=2/3$ (esattamente due richieste sullo stesso server) e $P(K=3)=1/9$ (tutte e tre sullo stesso server). Le tre probabilità sommano a 1.
</div>

<div class="psi-passo" markdown="1">
Per la definizione di valore atteso:

$$
\mathbb{E}[K]=0\cdot\frac29+1\cdot\frac23+3\cdot\frac19=\frac23+\frac13=1 .
$$
</div>

<div class="psi-passo" markdown="1">
Serve tutta la PMF di $K$, con i casi da contare e il valore 2 da escludere. Con le indicatrici basta una probabilità, $1/3$, senza nessuna distribuzione.
</div>

</div>

??? success "Risposta attesa"
    **Strumenti.** [Complementare](../settimana_01/index.md#b-la-regola-del-complementare) (Settimana 1), [equiprobabilità](../settimana_03/index.md#classica) e [problema dei compleanni](../settimana_03/index.md#paradosso) (Settimana 3); nel bonus, [indicatrici](../settimana_04/index.md#indicatrici) e [linearità del valore atteso](../settimana_04/index.md#linearita-dipendenza) (Settimana 4).

    **Modello.** Ogni richiesta sceglie uno dei 3 server in modo uniforme e indipendente dalle altre, quindi tutti i modi di assegnare le richieste ai server hanno la stessa probabilità. L'evento «almeno due richieste sullo stesso server» si calcola con il complementare, «tre server diversi», come nel problema dei compleanni.

    **Procedimento.** La prima richiesta va dove capita, la seconda deve evitare il server della prima, con probabilità 2/3, e la terza deve evitare i due server già occupati, con probabilità 1/3: in tutto $\frac23\cdot\frac13=\frac29$. Quindi almeno due richieste finiscono sullo stesso server con probabilità $7/9\approx0{,}78$. Il team sbaglia: le coincidenze nascono dalle coppie di richieste, e non dal confronto tra il numero di server e il numero di richieste.

    **Bonus.** Si associa un'indicatrice a ogni coppia di richieste. Le coppie sono 3, e ciascuna finisce sullo stesso server con probabilità 1/3, quindi per la linearità del valore atteso il numero medio è $3\cdot1/3=1$. La linearità non richiede che le indicatrici siano indipendenti.

## 3 · Due repliche, gli stessi giorni {: #repliche }

!!! question psi-enunciato "Domanda"
    Un database ha due repliche e risponde finché almeno una delle due è attiva. Dai log, ciascuna replica è stata giù nel 10% dei giorni, e tutte e due insieme nel 5%. Il team ha stimato che il database sia giù un giorno su cento: secondo i log ha ragione? Quanto vale la covarianza tra le indicatrici dei guasti delle due repliche?

### Soluzione guidata {: #repliche-soluzione }

<div class="psi-passi" markdown="1">

<div class="psi-passo" markdown="1">
Chiamiamo $X$ l'indicatrice della prima replica, che vale 1 nei giorni in cui è giù e 0 negli altri, e $Y$ quella della seconda. Usiamo le frequenze dei log come probabilità: $P(X=1)=0{,}1$, $P(Y=1)=0{,}1$ e $P(X=1,\,Y=1)=0{,}05$. È ragionevole se i log coprono molti giorni, in condizioni simili a quelle di oggi.
</div>

<div class="psi-passo" markdown="1">
Le repliche sono in parallelo: il database risponde finché almeno una è attiva, quindi è giù soltanto nei giorni in cui sono giù tutte e due. L'evento è $\{X=1,\,Y=1\}$.
</div>

<div class="psi-passo" markdown="1">
Il team ha moltiplicato le due probabilità: $0{,}1\cdot0{,}1=0{,}01$, un giorno su cento. Moltiplicare così è la regola del prodotto per eventi **indipendenti**: il team ha supposto, senza dirlo, che le due repliche si guastino indipendentemente l'una dall'altra.
</div>

<div class="psi-passo" markdown="1">
Secondo i log le repliche sono giù insieme nel 5% dei giorni: il database è giù 5 giorni su cento, cinque volte la stima del team. Il team sbaglia, e i log mostrano anche perché: $0{,}05\neq0{,}1\cdot0{,}1$, quindi i guasti non sono indipendenti. Detto con la probabilità condizionata: nei giorni in cui la prima replica è giù, la seconda è giù con probabilità $0{,}05/0{,}1=1/2$, e non $0{,}1$.
</div>

<div class="psi-passo" markdown="1">
Con le indicatrici conviene la formula di calcolo, che chiede tre medie:

$$
\operatorname{Cov}(X,Y)=\mathbb{E}[XY]-\mathbb{E}[X]\,\mathbb{E}[Y].
$$
</div>

<div class="psi-passo" markdown="1">
La media di un'indicatrice è la probabilità del suo evento, quindi $\mathbb{E}[X]=\mathbb{E}[Y]=0{,}1$. Il prodotto $XY$ vale 1 soltanto quando $X=1$ e $Y=1$, e 0 in tutti gli altri casi: è l'indicatrice di «tutte e due giù». Quindi $\mathbb{E}[XY]=0{,}05$.
</div>

<div class="psi-passo" markdown="1">
Sostituendo nella formula:

$$
\operatorname{Cov}(X,Y)=0{,}05-0{,}1\cdot0{,}1=0{,}04 .
$$
</div>

<div class="psi-passo" markdown="1">
La covarianza è positiva: le due repliche tendono a essere giù negli stessi giorni, per esempio perché condividono l'alimentazione, la rete o il rack. Per un sistema in parallelo è il caso peggiore: la seconda replica serve proprio nei giorni in cui cade la prima, e qui in metà di quei giorni cade anche lei.
</div>

</div>

### Altre strade {: #repliche-altre }

#### La tabella congiunta e la definizione di covarianza {: #repliche-tabella }

<div class="psi-passi" markdown="1">

<div class="psi-passo" markdown="1">
Dai dati conosciamo una casella, $p(1,1)=0{,}05$, e i due margini. Le altre caselle si ricavano per differenza: $p(1,0)=P(X=1)-p(1,1)=0{,}1-0{,}05=0{,}05$ e, allo stesso modo, $p(0,1)=0{,}05$. L'ultima casella completa la somma a 1: $p(0,0)=1-0{,}05-0{,}05-0{,}05=0{,}85$.

|  | $Y=1$ | $Y=0$ | totale |
|---|:---:|:---:|:---:|
| $X=1$ | 0,05 | 0,05 | 0,10 |
| $X=0$ | 0,05 | 0,85 | 0,90 |
| **totale** | 0,10 | 0,90 | 1 |
</div>

<div class="psi-passo" markdown="1">
Le medie sono $\mu_X=\mu_Y=0{,}1$. Quando una variabile vale 1, il suo scarto dalla media è $1-0{,}1=0{,}9$; quando vale 0, è $0-0{,}1=-0{,}1$.
</div>

<div class="psi-passo" markdown="1">
Per la definizione, $\operatorname{Cov}(X,Y)=\sum_x\sum_y(x-\mu_X)(y-\mu_Y)\,p(x,y)$ ha quattro termini, uno per casella:

$$
\begin{aligned}
\operatorname{Cov}(X,Y)&=0{,}9\cdot0{,}9\cdot0{,}05+0{,}9\cdot(-0{,}1)\cdot0{,}05\\
&\quad+(-0{,}1)\cdot0{,}9\cdot0{,}05+(-0{,}1)\cdot(-0{,}1)\cdot0{,}85\\
&=0{,}0405-0{,}0045-0{,}0045+0{,}0085=0{,}04 .
\end{aligned}
$$
</div>

<div class="psi-passo" markdown="1">
Il risultato è lo stesso, ma bisogna ricostruire quattro caselle, calcolare quattro prodotti con i segni giusti e sommarli: molte occasioni per sbagliare, e molto più dei due minuti dell'esame. La formula di calcolo con le indicatrici usa una casella sola, quella in cui $XY=1$. La tabella resta utile come controllo: mostra subito, per esempio, che almeno una replica è giù nel $0{,}05+0{,}05+0{,}05=15\%$ dei giorni.
</div>

</div>

### Domanda bonus {: #repliche-bonus }

!!! question psi-enunciato "Bonus"
    Il responsabile conclude che il guasto di una replica provoca il guasto dell'altra. I log lo dimostrano?

<div class="psi-passi" markdown="1">

<div class="psi-passo" markdown="1">
La covarianza positiva dice che i guasti delle due repliche capitano spesso negli stessi giorni. È una misura di associazione: dice **che** le repliche cadono insieme, non **perché**.
</div>

<div class="psi-passo" markdown="1">
Per avere un numero senza unità di misura si usa la correlazione. Per un'indicatrice $X^2=X$, quindi $\operatorname{Var}(X)=\mathbb{E}[X^2]-\mathbb{E}[X]^2=0{,}1-0{,}01=0{,}09$ e $\sigma_X=0{,}3$; lo stesso vale per $Y$. Allora

$$
\rho=\frac{\operatorname{Cov}(X,Y)}{\sigma_X\,\sigma_Y}=\frac{0{,}04}{0{,}3\cdot0{,}3}\approx0{,}44 :
$$

un legame positivo, lontano sia da 0 sia da 1.
</div>

<div class="psi-passo" markdown="1">
Gli stessi log sono compatibili con due spiegazioni. Può esserci una **causa comune**: le repliche condividono l'alimentazione, la rete o il rack, e un solo guasto le spegne tutte e due. Oppure un **effetto diretto**: quando una replica cade, l'altra riceve tutto il traffico e cade per il sovraccarico. In tutti e due i casi le repliche risultano giù negli stessi giorni.
</div>

<div class="psi-passo" markdown="1">
No, i log non lo dimostrano. Una correlazione non dimostra un rapporto di causa ed effetto: gli stessi numeri vanno d'accordo sia con la causa comune sia con l'effetto diretto. Per distinguere le due spiegazioni servono altre informazioni, per esempio l'ordine dei guasti nella giornata o i log dell'alimentazione.
</div>

</div>

??? success "Risposta attesa"
    **Strumenti.** [Affidabilità in parallelo](../settimana_01/index.md#a-collegamento-in-parallelo-ridondanza-e-tolleranza-ai-guasti) e [indipendenza](../settimana_01/index.md#9-indipendenza-stocastica-e-il-trabocchetto-fondamentale) (Settimana 1), [indicatrici](../settimana_04/index.md#indicatrici) (Settimana 4), [covarianza](../settimana_07/index.md#formula-covarianza) (Settimana 7), [frequenze usate come probabilità](../settimana_08/index.md#frequenze) (Settimana 8); nel bonus, [correlazione](../settimana_07/index.md#correlazione) e [causa](../settimana_07/index.md#causazione) (Settimana 7).

    **Modello.** Chiamiamo $X$ e $Y$ le indicatrici che valgono 1 nei giorni in cui è giù la prima o la seconda replica, e usiamo le frequenze dei log come probabilità. Le repliche sono in parallelo, quindi il database è giù soltanto quando lo sono entrambe. La stima del team, $0{,}1\cdot0{,}1=0{,}01$, presuppone che i guasti delle due repliche siano indipendenti.

    **Procedimento.** Secondo i log il database è giù nel 5% dei giorni, cinque volte più spesso della stima del team: il team sbaglia, perché i guasti non sono indipendenti. Il prodotto $XY$ vale 1 solo nei giorni in cui sono giù entrambe, quindi $\mathbb{E}[XY]=0{,}05$, e la covarianza è $0{,}05-0{,}1\cdot0{,}1=0{,}04$. È positiva: le repliche tendono a essere giù negli stessi giorni, per esempio perché condividono l'alimentazione o la rete.

    **Bonus.** No. La covarianza dice che le repliche sono giù negli stessi giorni, ma non perché. Può esserci una causa comune, come l'alimentazione condivisa, oppure un effetto diretto, come la replica rimasta sola che cade per il sovraccarico. Una correlazione non dimostra un rapporto di causa ed effetto.

## 4 · Le sessioni oltre la mezz'ora {: #sessioni }

!!! question psi-enunciato "Domanda"
    Il cruscotto di un servizio mostra che la durata delle sessioni ha media 10 minuti e deviazione standard 10 minuti, ma non dice quale forma abbia la distribuzione. Con la disuguaglianza di Čebyšëv, che cosa puoi garantire sulla probabilità che una sessione superi i 30 minuti? Il team ne conclude che una sessione su quattro supera i 30 minuti: ha ragione?

### Soluzione guidata {: #sessioni-soluzione }

<div class="psi-passi" markdown="1">

<div class="psi-passo" markdown="1">
La durata $T$ di una sessione ha media $\mu=10$ minuti e deviazione standard $\sigma=10$ minuti, purché i numeri del cruscotto siano corretti. Non conosciamo la forma della distribuzione: niente tabella della distribuzione normale, niente formula di una distribuzione nota. Serve un risultato che valga per **qualunque** distribuzione con questa media e questa deviazione standard, ed è la disuguaglianza di Čebyšëv.
</div>

<div class="psi-passo" markdown="1">
La disuguaglianza di Čebyšëv dice che, per ogni variabile aleatoria con varianza finita e per ogni $k>0$,

$$
P\big(|T-\mu|\ge k\sigma\big)\le\frac{1}{k^2}.
$$
</div>

<div class="psi-passo" markdown="1">
I 30 minuti stanno $30-10=20$ minuti sopra la media, cioè $20/10=2$ deviazioni standard: $k=2$.
</div>

<div class="psi-passo" markdown="1">
La disuguaglianza parla delle due code insieme: $|T-10|\ge20$ vuol dire $T\ge30$ oppure $T\le-10$. Se una sessione dura almeno 30 minuti, allora $|T-10|\ge20$: l'evento che ci interessa è contenuto in quello della disuguaglianza, quindi la sua probabilità non può essere più grande.

$$
P(T\ge30)\le P\big(|T-10|\ge20\big)\le\frac{1}{2^2}=\frac14 .
$$
</div>

<div class="psi-passo" markdown="1">
Si potrebbe pensare di dare metà del tetto a ciascuna coda, cioè $1/8$. Non si può: dividere a metà vorrebbe dire supporre che la distribuzione sia simmetrica, e della sua forma non sappiamo niente. Anzi, qui la coda di sinistra è vuota, perché una durata non è mai negativa e $T\le-10$ è impossibile.
</div>

<div class="psi-passo" markdown="1">
Al massimo una sessione su quattro supera i 30 minuti, qualunque sia la forma della distribuzione.
</div>

<div class="psi-passo" markdown="1">
Il team sbaglia. $1/4$ è un tetto, non una stima: dice quanto la probabilità **non può superare**, non quanto vale. La probabilità vera può essere molto più piccola, e il bonus ne mostra un esempio.
</div>

</div>

### Altre strade {: #sessioni-altre }

#### La disuguaglianza di Markov {: #sessioni-markov }

<div class="psi-passi" markdown="1">

<div class="psi-passo" markdown="1">
La disuguaglianza di Markov si può usare: una durata non è mai negativa, e la soglia di 30 minuti è positiva. La disuguaglianza di Markov chiede soltanto la media.
</div>

<div class="psi-passo" markdown="1">
Il tetto è

$$
P(T\ge30)\le\frac{\mathbb{E}[T]}{30}=\frac{10}{30}=\frac13 .
$$
</div>

<div class="psi-passo" markdown="1">
È una garanzia vera, ma più debole: $1/3$ invece di $1/4$. La disuguaglianza di Markov non usa la deviazione standard, e con un'informazione in meno il tetto è più largo. In più, la domanda chiedeva la disuguaglianza di Čebyšëv.
</div>

</div>

### Domanda bonus {: #sessioni-bonus }

!!! question psi-enunciato "Bonus"
    Se la durata avesse distribuzione esponenziale con media 10 minuti, quanto varrebbe la probabilità di superare i 30 minuti?

<div class="psi-passi" markdown="1">

<div class="psi-passo" markdown="1">
La distribuzione esponenziale con parametro $\lambda$ ha media $1/\lambda$. Una media di 10 minuti vuol dire $\lambda=1/10$ al minuto.
</div>

<div class="psi-passo" markdown="1">
Per la distribuzione esponenziale $P(T>t)=e^{-\lambda t}$, quindi

$$
P(T>30)=e^{-30/10}=e^{-3}\approx0{,}05 .
$$
</div>

<div class="psi-passo" markdown="1">
Una sessione su venti supera la mezz'ora: cinque volte meno del tetto di $1/4$.
</div>

<div class="psi-passo" markdown="1">
La distribuzione esponenziale ha anche deviazione standard $1/\lambda=10$ minuti: è una delle distribuzioni compatibili con il cruscotto. La disuguaglianza di Čebyšëv vale anche per lei, come deve, ma il suo tetto è lontano dal valore vero. È il prezzo della garanzia: vale per tutte le distribuzioni, quindi non può essere precisa per nessuna in particolare.
</div>

</div>

#### Un'altra strada per il bonus: integrare la densità {: #sessioni-bonus-integrale }

<div class="psi-passi" markdown="1">

<div class="psi-passo" markdown="1">
La densità è $f(t)=\frac{1}{10}e^{-t/10}$ per $t\ge0$, e la probabilità di superare i 30 minuti è l'area sotto la densità a destra di 30:

$$
P(T>30)=\int_{30}^{\infty}\frac{1}{10}\,e^{-t/10}\,dt=\Big[-e^{-t/10}\Big]_{30}^{\infty}=e^{-3}.
$$
</div>

<div class="psi-passo" markdown="1">
È il conto che produce la formula della coda, $e^{-\lambda t}$, rifatto da capo: stesso numero, con un integrale in più. Lo stesso vale per la funzione di ripartizione: $1-F(30)=1-\left(1-e^{-3}\right)=e^{-3}$.
</div>

</div>

??? success "Risposta attesa"
    **Strumenti.** [Disuguaglianza di Čebyšëv](../settimana_08/index.md#cebysev) su una sola coda (Settimana 8); nel bonus, la [distribuzione esponenziale](../settimana_06/index.md#esponenziale) (Settimana 6).

    **Modello.** La disuguaglianza di Čebyšëv usa soltanto la media e la deviazione standard, e vale per qualunque distribuzione con varianza finita. Qui la durata $T$ ha $\mu=10$ e $\sigma=10$ minuti, purché i numeri del cruscotto siano corretti.

    **Procedimento.** 30 minuti stanno due deviazioni standard sopra la media. L'evento $T\ge30$ è contenuto nell'evento $|T-10|\ge20$, quindi $P(T\ge30)\le1/2^2=1/4$. Il team sbaglia: 1/4 è un tetto, che vale per tutte le distribuzioni con questa media e questa deviazione standard, e la probabilità vera può essere molto più piccola. Il tetto per una sola coda non si divide per due, perché non sappiamo se la distribuzione sia simmetrica.

    **Bonus.** $P(T>30)=e^{-30/10}=e^{-3}\approx0{,}05$: una sessione su venti, molto meno del tetto di 1/4.

## 5 · La quota oraria {: #quota }

!!! question psi-enunciato "Domanda"
    Un client chiama un'API esterna secondo il modello di Poisson, in media una volta al secondo: in un'ora le chiamate sono in media 3600, con deviazione standard 60. Il fornitore accetta al massimo 3720 chiamate all'ora. Con quale probabilità, in un'ora, il client supera la quota? Perché qui si può usare la distribuzione normale?

### Soluzione guidata {: #quota-soluzione }

<div class="psi-passi" markdown="1">

<div class="psi-passo" markdown="1">
È aleatorio il numero $N$ di chiamate in un'ora. Il testo ne dà la media, 3600, e la deviazione standard, 60. Cerchiamo $P(N>3720)$.
</div>

<div class="psi-passo" markdown="1">
Chiamiamo $X_i$ il numero di chiamate nel secondo $i$. Allora $N=X_1+X_2+\dots+X_{3600}$. Nel modello di Poisson i secondi sono indipendenti, e ogni $X_i$ ha la stessa distribuzione, la distribuzione di Poisson con media 1, che ha varianza finita.
</div>

<div class="psi-passo" markdown="1">
Per il teorema del limite centrale, la somma di molte variabili indipendenti, con la stessa distribuzione e varianza finita, ha distribuzione approssimativamente normale. Qui gli addendi sono 3600, quindi $N$ è circa normale, con la sua media, 3600, e la sua deviazione standard, 60.
</div>

<div class="psi-passo" markdown="1">
Standardizziamo: $Z=(N-3600)/60$ dice di quante deviazioni standard $N$ sta sopra o sotto la media, e ha distribuzione circa normale standard. La quota corrisponde a

$$
z=\frac{3720-3600}{60}=\frac{120}{60}=2 .
$$
</div>

<div class="psi-passo" markdown="1">
Con la tabella di $\Phi$:

$$
\begin{aligned}
P(N>3720)&\approx P(Z>2)=1-\Phi(2)\\
&\approx1-0{,}9772=0{,}0228 .
\end{aligned}
$$

Circa 2 ore su 100: in un mese con il client sempre acceso, 720 ore, circa 16 ore oltre la quota.
</div>

<div class="psi-passo" markdown="1">
Il conto vale se il tasso resta costante durante l'ora e le chiamate non arrivano a ondate. Un processo che ogni ora manda un blocco di chiamate tutte insieme romperebbe l'indipendenza tra i secondi.
</div>

<div class="psi-passo" markdown="1">
La distribuzione normale descrive il totale di un'ora, che è una somma. Le chiamate di un singolo secondo restano una variabile aleatoria poissoniana con media 1, che non somiglia affatto a una campana: vale 0 in circa un secondo su tre, perché $e^{-1}\approx0{,}37$.
</div>

</div>

### Altre strade {: #quota-altre }

#### Il conto esatto con la distribuzione di Poisson {: #quota-esatto }

<div class="psi-passi" markdown="1">

<div class="psi-passo" markdown="1">
Nel modello di Poisson anche il numero di chiamate in un'ora ha distribuzione di Poisson, con media $\lambda t=1\cdot3600=3600$.
</div>

<div class="psi-passo" markdown="1">
La probabilità esatta è una somma:

$$
P(N>3720)=1-\sum_{k=0}^{3720}e^{-3600}\,\frac{3600^k}{k!},
$$

una somma di 3721 termini con numeri enormi: a mano non si fa, serve un computer.
</div>

<div class="psi-passo" markdown="1">
Il computer dà $0{,}02275$, praticamente lo stesso numero dell'approssimazione normale. La strada è corretta ma impraticabile senza un calcolatore: il teorema del limite centrale la sostituisce con una sola lettura della tabella di $\Phi$.
</div>

</div>

#### La disuguaglianza di Čebyšëv {: #quota-cebysev }

<div class="psi-passi" markdown="1">

<div class="psi-passo" markdown="1">
3720 sta 120 chiamate sopra la media, cioè 2 deviazioni standard. Come nella domanda sulle sessioni,

$$
P(N\ge3720)\le P\big(|N-3600|\ge120\big)\le\frac{1}{2^2}=\frac14 .
$$
</div>

<div class="psi-passo" markdown="1">
È una garanzia valida, ma dice soltanto «al massimo un'ora su quattro», un tetto più di dieci volte più grande della stima normale. La disuguaglianza di Čebyšëv non usa la forma della distribuzione, mentre qui il teorema del limite centrale ci dice che la forma è una campana: è un'informazione da non sprecare.
</div>

</div>

### Domanda bonus {: #quota-bonus }

!!! question psi-enunciato "Bonus"
    Da dove viene la deviazione standard di 60?

<div class="psi-passi" markdown="1">

<div class="psi-passo" markdown="1">
Le chiamate di un secondo sono una variabile aleatoria poissoniana con media 1, e per una variabile aleatoria poissoniana la varianza è uguale alla media: $\operatorname{Var}(X_i)=1$.
</div>

<div class="psi-passo" markdown="1">
I 3600 secondi sono indipendenti, e la varianza di una somma di variabili indipendenti è la somma delle varianze:

$$
\operatorname{Var}(N)=\operatorname{Var}(X_1)+\dots+\operatorname{Var}(X_{3600})=3600\cdot1=3600 .
$$
</div>

<div class="psi-passo" markdown="1">
La deviazione standard è la radice della varianza: $\sqrt{3600}=60$.
</div>

<div class="psi-passo" markdown="1">
Si sommano le varianze, non le deviazioni standard. Sommando le 3600 deviazioni standard, che valgono 1, verrebbe 3600, un numero sessanta volte troppo grande. La deviazione standard di una somma cresce come la radice del numero di addendi, non come il numero.
</div>

</div>

#### Un'altra strada per il bonus: la distribuzione di Poisson dell'ora {: #quota-bonus-poisson }

<div class="psi-passi" markdown="1">

<div class="psi-passo" markdown="1">
Il numero di chiamate in un'ora è una variabile aleatoria poissoniana con media 3600, quindi ha varianza 3600 e deviazione standard 60.
</div>

<div class="psi-passo" markdown="1">
È più breve, ma usa il fatto che anche il totale dell'ora abbia distribuzione di Poisson. La strada della somma vale per qualunque somma di variabili indipendenti, e spiega perché la deviazione standard cresce come la radice del numero di secondi.
</div>

</div>

??? success "Risposta attesa"
    **Strumenti.** [Modello di Poisson](../settimana_05/index.md#tasso) (Settimana 5), [standardizzazione](../settimana_06/index.md#standardizzazione) e [tabella](../settimana_06/index.md#standard) di $\Phi$ (Settimana 6), [teorema del limite centrale](../settimana_09/index.md#ricetta) (Settimana 9); nel bonus, la [varianza di una somma](../settimana_08/index.md#varianza-somma) di variabili indipendenti (Settimana 8).

    **Modello.** Il numero $N$ di chiamate in un'ora è la somma delle chiamate dei suoi 3600 secondi, che sono indipendenti, hanno tutte la stessa distribuzione e una varianza finita. Per il teorema del limite centrale una somma di questo tipo è approssimativamente normale, quindi $N$ è circa normale con media 3600 e deviazione standard 60. Le ipotesi sono un tasso costante durante l'ora e chiamate che non arrivano a ondate.

    **Procedimento.** Standardizziamo: $Z=(N-3600)/60$ dice di quante deviazioni standard $N$ si trova sopra o sotto la sua media, e la quota 3720 corrisponde a $Z=2$. Quindi $P(N>3720)\approx1-\Phi(2)\approx0{,}023$: circa 2 ore su 100. La distribuzione normale descrive il totale di un'ora, che è una somma, e non le chiamate di un singolo secondo, che restano una distribuzione di Poisson con media 1.

    **Bonus.** Le chiamate di ogni secondo hanno distribuzione di Poisson con media 1, quindi anche varianza 1. I secondi sono indipendenti, e la varianza di una somma di variabili indipendenti è la somma delle varianze: $3600\cdot1=3600$, da cui la deviazione standard $\sqrt{3600}=60$.

## 6 · La latenza sopra i 60 ms {: #latenza }

!!! question psi-enunciato "Domanda"
    Un sistema di monitoraggio misura la latenza delle richieste a un server. Quando il server è sano, la latenza ha distribuzione normale con media 40 ms e deviazione standard 10 ms; quando è degradato, ha distribuzione normale con media 60 ms e la stessa deviazione standard. Il server è sano tre volte su quattro. Una richiesta impiega più di 60 ms, e un collega conclude che il server è sicuramente degradato, perché per un server sano una latenza così è rarissima. Con quale probabilità il server è degradato? Il collega ha ragione?

### Soluzione guidata {: #latenza-soluzione }

<div class="psi-passi" markdown="1">

<div class="psi-passo" markdown="1">
Le ipotesi sono due: $D$, «il server è degradato», e il suo complementare $\bar D$, «il server è sano». Le probabilità a priori sono $P(D)=1/4$ e $P(\bar D)=3/4$. L'evidenza è l'evento $E$, «la latenza $L$ supera i 60 ms». La campana è un'ipotesi del testo: le latenze reali non sono mai negative e hanno spesso una coda lunga a destra.
</div>

<div class="psi-passo" markdown="1">
60 ms è proprio la media del server degradato, e la campana è simmetrica attorno alla media: $P(E\mid D)=1/2$, senza tabella.
</div>

<div class="psi-passo" markdown="1">
60 ms sta $(60-40)/10=2$ deviazioni standard sopra la media del server sano. Per la regola 68–95–99,7, fuori da due deviazioni standard dalla media resta il 5% dei casi, metà sopra e metà sotto per la simmetria della campana:

$$
P(E\mid\bar D)\approx\frac{5\%}{2}=2{,}5\% .
$$

Il collega ha ragione su un punto: per un server sano una latenza così capita circa una volta su 40.
</div>

<div class="psi-passo" markdown="1">
Per il teorema di Bayes:

$$
P(D\mid E)\approx\frac{\frac12\cdot\frac14}{\frac12\cdot\frac14+0{,}025\cdot\frac34}=\frac{0{,}125}{0{,}125+0{,}019}\approx0{,}87 .
$$
</div>

<div class="psi-passo" markdown="1">
Il collega ha ragione solo in parte. La misura è un indizio forte: la probabilità che il server sia degradato sale da $1/4$ a circa $0{,}87$. Ma non è una certezza: in circa 13 casi su 100 una latenza così viene da un server sano. Probabilmente il collega ha confuso due probabilità diverse: che un server sano dia questa latenza, il 2,5%, e che il server sia sano sapendo che ha dato questa latenza, il 13%. <!--È la confusione dell'inverso della Settimana 2. Il 2,5% è piccolo, ma i server sani sono tre volte più frequenti di quelli degradati.-->
</div>

</div>

### Altre strade {: #latenza-altre }

#### Le frequenze naturali {: #latenza-frequenze }

<div class="psi-passi" markdown="1">

<div class="psi-passo" markdown="1">
Immagina 800 richieste. In 200 il server è degradato, e metà di queste, 100, superano i 60 ms. Nelle altre 600 il server è sano, e il 2,5% di queste supera i 60 ms: 15 richieste.
</div>

<div class="psi-passo" markdown="1">
Le richieste oltre i 60 ms sono $100+15=115$, e in 100 di queste il server è degradato: $100/115\approx0{,}87$. Con il valore esatto della tabella, $1-\Phi(2)\approx0{,}0228$ invece del 2,5%, si ritrova 0,88.
</div>

<div class="psi-passo" markdown="1">
È lo stesso conto del teorema di Bayes, con numeri interi al posto delle frazioni. Con 800 richieste i numeri vengono interi e il conto si fa a mente; mostra subito da dove vengono i casi che il collega ha dimenticato: 15 richieste lente su 115 vengono da un server sano.
</div>

</div>

### Domanda bonus {: #latenza-bonus }

!!! question psi-enunciato "Bonus"
    Se la richiesta avesse impiegato tra 45 e 55 ms, con quale probabilità il server sarebbe degradato?

<div class="psi-passi" markdown="1">

<div class="psi-passo" markdown="1">
L'intervallo da 45 a 55 ms è centrato in 50, a metà strada tra le due medie. Per il server sano sta tra 0,5 e 1,5 deviazioni standard **sopra** la media; per quello degradato tra 0,5 e 1,5 deviazioni standard **sotto**.
</div>

<div class="psi-passo" markdown="1">
Le due campane hanno la stessa larghezza, quindi le due aree sono una l'immagine allo specchio dell'altra: $P(E\mid D)=P(E\mid\bar D)$. Con la tabella, valgono entrambe $\Phi(1{,}5)-\Phi(0{,}5)\approx0{,}24$, ma il conto non serve.
</div>

<div class="psi-passo" markdown="1">
Nel teorema di Bayes le due verosimiglianze uguali si semplificano, e resta la probabilità a priori: $P(D\mid E)=1/4$.
</div>

<div class="psi-passo" markdown="1">
Questa misura non distingue i due stati, quindi non sposta niente: il server resta sano con probabilità $3/4$, come prima. Una latenza sopra la media del server sano non basta: conta il confronto tra le due verosimiglianze.
</div>

</div>

??? success "Risposta attesa"
    **Strumenti.** [Teorema di Bayes](../settimana_02/index.md#5-il-teorema-di-bayes) con la [probabilità totale](../settimana_02/index.md#4-il-teorema-della-probabilita-totale) (Settimana 2), [standardizzazione](../settimana_06/index.md#standardizzazione) e [regola 68–95–99,7](../settimana_06/index.md#regola-empirica) (Settimana 6).

    **Modello.** Le ipotesi sono «server degradato», con probabilità a priori $1/4$, e «server sano», con probabilità $3/4$. In ciascuno dei due stati la latenza è normale con deviazione standard 10 ms, e media 60 ms o 40 ms. La campana è un'ipotesi del testo.

    **Procedimento.** Per il server degradato, 60 ms è la media, quindi $P(L>60\mid D)=1/2$. Per il server sano, 60 ms sta 2 deviazioni standard sopra la media, e per la regola 68–95–99,7 $P(L>60\mid\bar D)\approx2{,}5\%$. Per il teorema di Bayes $P(D\mid L>60)\approx0{,}125/(0{,}125+0{,}019)\approx0{,}87$. Il collega sbaglia a dire «sicuramente»: confonde la probabilità della latenza dato il server sano, il 2,5%, con la probabilità che il server sia sano data la latenza, il 13%.

    **Bonus.** Tra 45 e 55 ms l'intervallo è a metà strada tra le due medie, quindi le due verosimiglianze sono uguali e si semplificano: la probabilità resta $1/4$, e la misura non dice niente.

## 7 · Il silenzio della coda {: #coda }

!!! question psi-enunciato "Domanda"
    I job arrivano alla coda di un cluster con tempi tra un arrivo e il successivo indipendenti, con distribuzione esponenziale di media 5 secondi. Da 15 secondi non arriva nessun job, e un collega dice che, dopo tanto silenzio, il prossimo arriverà a momenti. Con quale probabilità il prossimo job arriva entro 5 secondi? Il collega ha ragione?

### Soluzione guidata {: #coda-soluzione }

<div class="psi-passi" markdown="1">

<div class="psi-passo" markdown="1">
Chiamiamo $T$ il tempo tra l'ultimo arrivo e il prossimo. Ha distribuzione esponenziale con media $1/\lambda=5$ secondi, quindi $\lambda=1/5$ al secondo, e la sua coda è $P(T>t)=e^{-t/5}$. Il modello è credibile se i job arrivano da molti utenti indipendenti, con un tasso costante; non lo è se li manda un processo periodico, come un job pianificato che parte a orari fissi.
</div>

<div class="psi-passo" markdown="1">
Sappiamo che $T>15$, e vogliamo che il job arrivi nei 5 secondi successivi, cioè che $T\le20$. È una probabilità condizionata: $P(T\le20\mid T>15)$.
</div>

<div class="psi-passo" markdown="1">
La distribuzione esponenziale non ha memoria: per ogni $s,t\ge0$ vale $P(T>s+t\mid T>s)=P(T>t)$. Con $s=15$ e $t=5$:

$$
P(T>20\mid T>15)=P(T>5)=e^{-5/5}=e^{-1}.
$$
</div>

<div class="psi-passo" markdown="1">
Passando al complementare,

$$
P(T\le20\mid T>15)=1-e^{-1}\approx1-0{,}37=0{,}63 .
$$
</div>

<div class="psi-passo" markdown="1">
Il collega sbaglia. Subito dopo un arrivo la probabilità di vedere il prossimo job entro 5 secondi è $P(T\le5)=1-e^{-1}\approx0{,}63$: lo stesso numero. I 15 secondi di silenzio non avvicinano il prossimo arrivo. È la fallacia del giocatore in versione continua: gli arrivi futuri sono indipendenti da quelli passati, quindi un'attesa lunga non rende il prossimo evento «dovuto».
</div>

<div class="psi-passo" markdown="1">
Nel modello, 15 secondi di silenzio hanno probabilità $P(T>15)=e^{-3}\approx0{,}05$: succede circa una volta su venti. Se silenzi così lunghi diventassero frequenti, il dubbio andrebbe sul modello, non sul prossimo arrivo: forse il tasso è calato, o una sorgente dei job si è fermata.
</div>

</div>

### Altre strade {: #coda-altre }

#### La definizione di probabilità condizionata {: #coda-definizione }

<div class="psi-passi" markdown="1">

<div class="psi-passo" markdown="1">
L'evento «$T\le20$ e $T>15$» è $15<T\le20$, quindi

$$
P(T\le20\mid T>15)=\frac{P(15<T\le20)}{P(T>15)}=\frac{e^{-3}-e^{-4}}{e^{-3}}=1-e^{-1}.
$$
</div>

<div class="psi-passo" markdown="1">
Il risultato è lo stesso, con un passaggio in più: è la dimostrazione dell'assenza di memoria rifatta con questi numeri. Conviene ricordare la proprietà e usarla subito.
</div>

</div>

#### Il conteggio di Poisson {: #coda-poisson }

<div class="psi-passi" markdown="1">

<div class="psi-passo" markdown="1">
I tempi esponenziali tra gli arrivi nascono dal modello di Poisson ([Settimana 6](../settimana_06/index.md#poisson-esponenziale)): eventi che arrivano uno alla volta, con un tasso costante $\lambda$ e con conteggi indipendenti in intervalli che non si sovrappongono ([Settimana 5, §11](../settimana_05/index.md#pezzetti)). In questo modello il numero di arrivi in un intervallo di durata $t$ ha distribuzione di Poisson con parametro $\lambda t$ ([Settimana 5, §17](../settimana_05/index.md#tasso)), e per l'ipotesi di indipendenza non dipende da quello che è successo prima. Nei prossimi 5 secondi il numero $N$ di job ha quindi distribuzione di Poisson con parametro $5/5=1$.
</div>

<div class="psi-passo" markdown="1">
«Il prossimo job arriva entro 5 secondi» vuol dire $N\ge1$:

$$
P(N\ge1)=1-P(N=0)=1-e^{-1}\approx0{,}63 .
$$
</div>

<div class="psi-passo" markdown="1">
È un'altra lettura della stessa proprietà: il conteggio di Poisson in un intervallo non dipende dai 15 secondi precedenti. È comoda quanto la prima strada, e collega l'esercizio al modello di Poisson della domanda 5.
</div>

</div>

### Domanda bonus {: #coda-bonus }

!!! question psi-enunciato "Bonus"
    Se il tempo tra due job avesse invece distribuzione uniforme tra 0 e 20 secondi, con quale probabilità, dopo 15 secondi di silenzio, il prossimo job arriverebbe entro 2 secondi?

<div class="psi-passi" markdown="1">

<div class="psi-passo" markdown="1">
Con la distribuzione uniforme tra 0 e 20 la densità vale $1/20$, e la probabilità di un intervallo è la sua lunghezza divisa per 20. Quindi $P(T>15)=5/20$ e $P(15<T\le17)=2/20$.
</div>

<div class="psi-passo" markdown="1">
Per la definizione di probabilità condizionata:

$$
P(T\le17\mid T>15)=\frac{2/20}{5/20}=\frac25=0{,}4 .
$$
</div>

<div class="psi-passo" markdown="1">
Subito dopo un arrivo, la stessa probabilità sarebbe $P(T\le2)=2/20=0{,}1$: dopo 15 secondi di silenzio è quattro volte più grande. La distribuzione uniforme ha memoria, come l'autobus della Settimana 6: dopo 15 secondi il job deve arrivare entro 5, perché $T$ non supera mai 20. Con questo modello il collega avrebbe ragione.
</div>

<div class="psi-passo" markdown="1">
Quale modello usare dipende da chi manda i job. Molti utenti indipendenti producono arrivi senza memoria, e va bene la distribuzione esponenziale. Un processo periodico con un piccolo ritardo variabile si comporta invece come la distribuzione uniforme, e lì l'attesa già trascorsa conta.
</div>

</div>

??? success "Risposta attesa"
    **Strumenti.** [Probabilità condizionata](../settimana_01/index.md#7-larrivo-dellinformazione-il-condizionamento-come-zoom-nello-spazio-campionario) (Settimana 1), [distribuzione esponenziale](../settimana_06/index.md#esponenziale) e [assenza di memoria](../settimana_06/index.md#memoria) (Settimana 6); nel bonus, la [distribuzione uniforme](../settimana_06/index.md#uniforme) (Settimana 6).

    **Modello.** Il tempo $T$ tra due arrivi ha distribuzione esponenziale con media 5 secondi, cioè $\lambda=1/5$ al secondo. È credibile se i job arrivano da molti utenti indipendenti con un tasso costante.

    **Procedimento.** Cerchiamo $P(T\le20\mid T>15)$. Per l'assenza di memoria $P(T>20\mid T>15)=P(T>5)=e^{-1}$, quindi la probabilità è $1-e^{-1}\approx0{,}63$, la stessa che subito dopo un arrivo. Il collega sbaglia: è la fallacia del giocatore, perché il silenzio passato non avvicina il prossimo arrivo. Un silenzio di 15 secondi capita circa una volta su venti, $e^{-3}\approx0{,}05$; se capitasse spesso, sarebbe il modello da rimettere in discussione.

    **Bonus.** Con la distribuzione uniforme tra 0 e 20 secondi, $P(T\le17\mid T>15)=(2/20)/(5/20)=0{,}4$, contro $0{,}1$ subito dopo un arrivo: la distribuzione uniforme ha memoria.

## 8 · Quattro esecuzioni di un benchmark {: #benchmark }

!!! question psi-enunciato "Domanda"
    Quattro esecuzioni dello stesso benchmark hanno durata media 20 ms e deviazione standard campionaria 4 ms. Quanto vale l'errore standard della media? Un collega scrive nel report «20 ± 4 ms al 95%», usando la regola 68–95–99,7: ha ragione? Con 4 dati, il valore critico della distribuzione $t$ di Student per il 95% è circa 3,18.

### Soluzione guidata {: #benchmark-soluzione }

<div class="psi-passi" markdown="1">

<div class="psi-passo" markdown="1">
Le quattro durate sono un campione i.i.d. della distribuzione delle durate del benchmark, e il parametro da stimare è la durata media vera $\mu$; la stima è $\bar x=20$ ms. L'ipotesi è credibile se le esecuzioni hanno le stesse condizioni, per esempio, girano sulla stessa macchina, con lo stesso stato della cache, ecc.
</div>

<div class="psi-passo" markdown="1">
L'errore standard è

$$
\operatorname{SE}=\frac{s}{\sqrt n}=\frac{4}{\sqrt4}=2\text{ ms}.
$$

$s=4$ ms descrive quanto sono diverse tra loro le singole esecuzioni; l'errore standard dice quanto cambierebbe la media se rifacessimo le quattro esecuzioni.
</div>

<div class="psi-passo" markdown="1">
Il collega ha moltiplicato l'errore standard per 2, il valore della regola 68–95–99,7: $2\cdot2=4$. Quella regola vale per la media standardizzata con $\sigma$, $(\bar X_n-\mu)/(\sigma/\sqrt n)$, che è circa normale standard per il [teorema del limite centrale](../settimana_09/index.md#standardizzata). Qui $\sigma$ non è nota: al suo posto c'è $s$, stimata da 4 soli dati, e la media standardizzata con $s$, $(\bar X_n-\mu)/(s/\sqrt n)$, ha la [distribuzione $t$ di Student](../settimana_10/index.md#t-student), più larga della normale. Con soli 4 dati il teorema del limite centrale non basta: entrambe le affermazioni suppongono che le durate siano circa normali.
</div>

<div class="psi-passo" markdown="1">
Con il valore critico della distribuzione $t$:

$$
20\pm3{,}18\cdot2\approx20\pm6{,}4\text{ ms},
$$

cioè circa $[13{,}6;\;26{,}4]$ ms.
</div>

<div class="psi-passo" markdown="1">
Il collega sbaglia. Il suo intervallo è troppo stretto: costruito così, conterrebbe la durata media vera meno spesso del 95% delle volte. Con 4 esecuzioni la durata media è nota soltanto a meno di 6 ms circa; per dire, per esempio, che una modifica fa guadagnare 3 ms servono più esecuzioni.
</div>

</div>

### Domanda bonus {: #benchmark-bonus }

!!! question psi-enunciato "Bonus"
    Quante esecuzioni servono per dimezzare l'errore standard?

<div class="psi-passi" markdown="1">

<div class="psi-passo" markdown="1">
$\operatorname{SE}=s/\sqrt n$, e la deviazione standard delle singole esecuzioni non cambia aggiungendo esecuzioni: $s$ resta circa 4 ms. Per dimezzare l'errore standard bisogna raddoppiare $\sqrt n$, cioè quadruplicare $n$.
</div>

<div class="psi-passo" markdown="1">
Servono $4\cdot4=16$ esecuzioni: $\operatorname{SE}\approx4/\sqrt{16}=1$ ms.
</div>

<div class="psi-passo" markdown="1">
L'errore scende come $1/\sqrt n$, non come $1/n$: la precisione costa, e costa sempre più cara. Con 16 dati, in più, il valore critico della distribuzione $t$ scende verso 2, e l'intervallo al 95% si restringe da circa ±6,4 ms a circa ±2 ms.
</div>

</div>

??? success "Risposta attesa"
    **Strumenti.** [Errore standard](../settimana_10/index.md#errore-standard), intervallo di confidenza con il valore critico della [distribuzione $t$](../settimana_10/index.md#t-student) (Settimana 10); la [regola 68–95–99,7](../settimana_06/index.md#regola-empirica) (Settimana 6) e quando non si può usare.

    **Modello.** Le quattro durate sono un campione i.i.d. delle durate del benchmark, e il parametro è la durata media vera. L'ipotesi richiede stesse condizioni per tutte le esecuzioni e nessun effetto di riscaldamento.

    **Procedimento.** L'errore standard è $s/\sqrt n=4/2=2$ ms. Il collega sbaglia: con $s$ al posto di $\sigma$ e 4 soli dati la regola 68–95–99,7 non vale, e il valore critico è quello della distribuzione $t$, 3,18. L'intervallo al 95% è $20\pm6{,}4$ ms; il suo, $20\pm4$, è troppo stretto.

    **Bonus.** L'errore standard scende come $1/\sqrt n$: per dimezzarlo servono quattro volte le esecuzioni, cioè 16.
