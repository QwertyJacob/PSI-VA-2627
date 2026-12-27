---
description: Le otto domande del primo round dell'esame orale sulla Settimana 10, ciascuna con le idee che una risposta corretta deve contenere.
---

[:material-book-open-variant: Apri la dispensa della Settimana 10](../../settimana_10/index.md){ .md-button }

# Settimana 10 — Domande d'esame del primo round

Questa pagina raccoglie le otto domande del primo round dell'esame orale che riguardano la [Settimana 10](../../settimana_10/index.md). Sono domande sui fondamenti: definizioni, distinzioni, ragionamenti da ricostruire e qualche piccolo calcolo. All'esame si estraggono due domande e scegli tu a quale rispondere: hai 30 secondi per leggerle e scegliere, e poi un minuto e mezzo per rispondere a voce. Gli argomenti sono quelli indicati nel [perimetro d'esame](../../settimana_10/index.md#esame) all'inizio della dispensa.

!!! info "Che cosa significa «risposta attesa»"
    Sotto ogni domanda trovi la risposta attesa. «Attesa» non significa che devi rispondere esattamente con quelle parole, né nello stesso ordine. Significa che una risposta corretta contiene quelle idee principali, perché sono loro a sostenerla. Puoi usare parole tue, un esempio diverso o un altro ordine: conta che le idee ci siano e che siano giuste.

Per studiare conviene provare prima a rispondere da soli, a voce e senza guardare, come si farebbe all'esame. Solo dopo si apre la risposta attesa e si controlla quali idee mancavano. Per questo le risposte sono chiuse: si aprono con un clic sul titolo.

La sezione [Domande d'esame](../index.md) raccoglie anche le domande delle altre settimane; la pagina [Come si svolge l'esame](../svolgimento.md) spiega come è fatto il secondo round.

Ogni domanda ha un codice. Per esempio, S10-R1-07 indica la settimana 10, il primo round e la domanda numero 7.

## Le domande

### S10-R1-01 · Parametro, stimatore e stima {: #s10-r1-01 }

In un sondaggio tra gli studenti del corso, 26 su 34 rispondono di sì. Qual è il parametro, qual è lo stimatore e qual è la stima?

??? success "Risposta attesa"
    Il parametro è $p$, la frazione di sì in tutto il corso: un numero della popolazione, fisso e sconosciuto. Lo stimatore è la frazione di sì tra 34 studenti scelti a caso, cioè la media campionaria delle 34 risposte, scritte come 1 per sì e 0 per no: è una variabile aleatoria, perché con altri 34 studenti verrebbe un altro valore. La stima è il valore che lo stimatore ha preso con le risposte raccolte davvero, $\hat p=26/34\approx0{,}76$.

### S10-R1-02 · Lo stimatore corretto {: #s10-r1-02 }

Che cosa vuol dire che uno stimatore è corretto? Corretto vuol dire anche preciso?

??? success "Risposta attesa"
    Uno stimatore $T$ di un parametro $\theta$ è corretto, o non distorto, se il suo valore atteso coincide con il parametro che esso stima: $\mathbb{E}[T]=\theta$. A parole: se potessimo rifare il campionamento moltissime volte, le stime si raccoglierebbero attorno al parametro, a volte sopra e a volte sotto, senza pendere da nessuna parte. Corretto non vuol dire preciso: le singole stime possono restare molto sparse attorno al centro, e quanto siano sparse lo dice la deviazione standard dello stimatore. La media campionaria è uno stimatore corretto della media $\mu$.

### S10-R1-03 · L'intervallo di confidenza con $\sigma$ nota {: #s10-r1-03 }

Quando la deviazione standard $\sigma$ è nota, l'intervallo di confidenza al 95% per la media $\mu$ è $\bar x\pm1{,}96\,\sigma/\sqrt n$. Che cosa sono $\sigma/\sqrt n$ e 1,96? Da dove viene il 95%?

??? success "Risposta attesa"
    $\sigma/\sqrt n$ è la deviazione standard della media campionaria $\bar X_n$. Per il teorema del limite centrale $\bar X_n$ è approssimativamente normale, con media $\mu$ e deviazione standard $\sigma/\sqrt n$. Il numero 1,96 è il valore della tabella per cui $\Phi(1{,}96)=0{,}975$: una normale cade entro 1,96 deviazioni standard dalla sua media con probabilità 0,95, e lascia fuori il 2,5% da ciascuna parte. Quindi $\bar X_n$ dista da $\mu$ meno di $K=1{,}96\,\sigma/\sqrt n$ con probabilità 0,95. Ma «$\bar X_n$ dista da $\mu$ meno di $K$» è lo stesso evento di «$\mu$ dista da $\bar X_n$ meno di $K$»: con probabilità 0,95 l'intervallo $\bar X_n\pm K$ contiene $\mu$. La probabilità riguarda l'intervallo prima di raccogliere i dati, perché i suoi estremi dipendono da $\bar X_n$.

### S10-R1-04 · L'errore standard {: #s10-r1-04 }

Che cos'è l'errore standard della media, e che cosa misura?

??? success "Risposta attesa"
    La media campionaria ha deviazione standard $\sigma/\sqrt n$, che misura la distanza tipica tra la stima e la media vera. Di solito $\sigma$ non è nota, e si mette al suo posto la deviazione standard del campione $s$: l'errore standard è $\operatorname{SE}=s/\sqrt n$, cioè la stima della deviazione standard della media campionaria. È il numero che si scrive dopo il segno $\pm$ accanto a una stima.

### S10-R1-05 · Pochi dati e $s$ al posto di $\sigma$ {: #s10-r1-05 }

Con 4 esecuzioni di un programma calcoli $\bar x\pm1{,}96\cdot s/\sqrt n$ e lo chiami intervallo al 95%. Che cosa c'è che non va?

??? success "Risposta attesa"
    Il valore 1,96 viene dalla distribuzione normale, e vale per la media standardizzata con la deviazione standard vera $\sigma$. Con $s$ al posto di $\sigma$ la media standardizzata segue un'altra distribuzione, la distribuzione $t$ di Student, che è più larga della normale, tanto più quanto meno sono i dati. Con soli 4 dati $s$ può venire, per caso, molto più piccola di $\sigma$, e l'intervallo con 1,96 è troppo stretto: contiene il valore vero molto meno del 95% delle volte. Serve un valore critico più grande, quello della distribuzione $t$; con un centinaio di dati la differenza non conta più.

### S10-R1-06 · Che cosa vuol dire «al 95%» {: #s10-r1-06 }

Per il tempo medio di esecuzione di un programma otteniamo l'intervallo di confidenza al 95% $[3{,}0;\;3{,}4]$ secondi. Un collega dice: «Il tempo medio vero sta tra 3,0 e 3,4 secondi con probabilità 0,95». Nella lettura frequentista è corretto?

??? success "Risposta attesa"
    No. Nella lettura frequentista il tempo medio vero è un numero fisso, e dopo i dati anche l'intervallo è fatto di due numeri fissi: o il valore vero sta tra 3,0 e 3,4, o non ci sta, e non c'è più niente a cui dare una probabilità. Il 95% riguarda la procedura: se rifacessimo il benchmark molte volte, circa il 95% degli intervalli costruiti in questo modo conterrebbe il tempo medio vero. La frase del collega sarebbe corretta per un intervallo di credibilità al 95%, nella lettura bayesiana, che però richiede di dare al parametro una distribuzione a priori.

### S10-R1-07 · Il bootstrap a passi {: #s10-r1-07 }

Hai un campione, che si suppone rappresentativo, di 12 tempi di risposta di richieste a un sistema e vuoi un intervallo di confidenza al 95% per il tempo medio di risposta, senza usare formule. Descrivi a passi il bootstrap con il metodo dei percentili.

??? success "Risposta attesa"
    Si calcola la media dei dodici tempi: è la stima. Poi si ripete molte volte, per esempio $B=10\,000$ volte, la seguente operazione: si estraggono dai dodici tempi del campione vero, con reinserimento, dodici valori a caso, che formano un campione bootstrap, e se ne calcola la media, che si conserva come replica. Si mettono in ordine le $B$ repliche e si prendono il valore sotto cui sta il 2,5% delle repliche e quello sotto cui sta il 97,5%: sono gli estremi dell'intervallo al 95%. L'idea è usare il campione al posto della popolazione, e guardare quanto la media cambia da un campione rifatto all'altro.

### S10-R1-08 · Quando l'errore standard non merita fiducia {: #s10-r1-08 }

La formula dell'errore standard, $s/\sqrt n$, suppone che i dati siano indipendenti. Se invece i dati sono dipendenti, per esempio misure consecutive che si somigliano tra loro, l'errore standard viene troppo grande o troppo piccolo? Perché? Fai un esempio.

??? success "Risposta attesa"
    Viene troppo piccolo, cioè troppo ottimista. Se le osservazioni vicine si somigliano, ognuna aggiunge poca informazione nuova rispetto alla precedente: $n$ dati che si somigliano a gruppi valgono come molti meno dati indipendenti. La media è quindi meno precisa di quanto dica $s/\sqrt n$, e anche la variabilità che si vede nel campione è più bassa di quella vera. L'errore standard viene troppo piccolo, e l'intervallo di confidenza troppo stretto. Un esempio sono i tassi di crescita annui dei prezzi delle case: il mercato attraversa periodi di crescita e periodi di crisi che durano parecchi anni, e un anno di forte crescita è di solito seguito da un altro anno di forte crescita. Un altro esempio sono i tempi di risposta dello stesso server misurati a pochi secondi di distanza.
