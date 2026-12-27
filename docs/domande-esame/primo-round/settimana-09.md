---
description: Le otto domande del primo round dell'esame orale sulla Settimana 9, ciascuna con le idee che una risposta corretta deve contenere.
---

[:material-book-open-variant: Apri la dispensa della Settimana 9](../../settimana_09/index.md){ .md-button }

# Settimana 9 — Domande d'esame del primo round

Questa pagina raccoglie le otto domande del primo round dell'esame orale che riguardano la [Settimana 9](../../settimana_09/index.md). Sono domande sui fondamenti: definizioni, distinzioni, ragionamenti da ricostruire e qualche piccolo calcolo. All'esame si estraggono due domande e scegli tu a quale rispondere: hai 30 secondi per leggerle e scegliere, e poi un minuto e mezzo per rispondere a voce. Gli argomenti sono quelli indicati nel [perimetro d'esame](../../settimana_09/index.md#esame) all'inizio della dispensa.

!!! info "Che cosa significa «risposta attesa»"
    Sotto ogni domanda trovi la risposta attesa. «Attesa» non significa che devi rispondere esattamente con quelle parole, né nello stesso ordine. Significa che una risposta corretta contiene quelle idee principali, perché sono loro a sostenerla. Puoi usare parole tue, un esempio diverso o un altro ordine: conta che le idee ci siano e che siano giuste.

Per studiare conviene provare prima a rispondere da soli, a voce e senza guardare, come si farebbe all'esame. Solo dopo si apre la risposta attesa e si controlla quali idee mancavano. Per questo le risposte sono chiuse: si aprono con un clic sul titolo.

La sezione [Domande d'esame](../index.md) raccoglie anche le domande delle altre settimane; la pagina [Come si svolge l'esame](../svolgimento.md) spiega come è fatto il secondo round.

Ogni domanda ha un codice. Per esempio, S9-R1-07 indica la settimana 9, il primo round e la domanda numero 7.

## Le domande

### S9-R1-01 · Una media che non migliora {: #s9-r1-01 }

Esiste una distribuzione per cui la media di mille osservazioni indipendenti non è più precisa di una sola osservazione. Com'è possibile, visto il teorema del limite centrale?

??? success "Risposta attesa"
    È possibile perché il teorema chiede un'ipotesi che quella distribuzione non soddisfa: la varianza finita. L'esempio è la distribuzione di Cauchy, che ha varianza infinita. Per lei la regola «la varianza della media è $\sigma^2/n$» non ha senso, e infatti la media di $n$ variabili di Cauchy indipendenti ha la stessa distribuzione di una variabile sola: fare la media non serve a niente.

### S9-R1-02 · I dati non diventano normali {: #s9-r1-02 }

Hai raccolto i tempi di risposta di diecimila richieste a un servizio web. Un collega dice: «Con così tanti dati, per il teorema del limite centrale il loro istogramma è una campana». Ha ragione?

??? success "Risposta attesa"
    No. Il teorema non dice che i dati diventano normali: dice che la somma, o la media, di molti dati indipendenti è approssimativamente normale. L'istogramma dei diecimila tempi resta quello che è, tipicamente asimmetrico con una coda lunga a destra: più dati rendono soltanto più nitido quell'istogramma storto. Ciò che ha una distribuzione quasi normale è la media dei tempi, cioè il numero che otterremmo calcolando la media su molte richieste, se ripetessimo il calcolo su tanti gruppi di richieste.

### S9-R1-03 · Una media che si stringe, ma resta una campana {: #s9-r1-03 }

Per la legge dei grandi numeri la media campionaria $\bar X_n$ si avvicina a $\mu$ al crescere di $n$. Per il teorema del limite centrale ha approssimativamente una distribuzione normale. Le due affermazioni sono in contrasto?

??? success "Risposta attesa"
    No: dicono due cose diverse sulla stessa media. La legge dei grandi numeri dice **dove** va: verso $\mu$, perché la probabilità di trovarla lontana da $\mu$ va a zero. Il teorema del limite centrale dice **come** oscilla attorno a $\mu$ mentre ci va: la sua distribuzione è approssimativamente una campana centrata in $\mu$ con deviazione standard $\sigma/\sqrt n$. Al crescere di $n$ la campana diventa sempre più stretta, e si schiaccia su $\mu$: è proprio quello che dice la legge dei grandi numeri.

### S9-R1-04 · Server in fila {: #s9-r1-04 }

Un servizio interroga 100 server uno dopo l'altro, e il suo tempo è la somma dei 100 tempi, indipendenti. Ciascun server ha tempo medio 10 ms e deviazione standard 3 ms. Quanto valgono la media e la deviazione standard del tempo totale? Che forma ha la sua distribuzione?

??? success "Risposta attesa"
    La media è $100\cdot10=1000$ ms. Le varianze si sommano perché i tempi sono indipendenti: $100\cdot3^2=900$, quindi la deviazione standard è $\sqrt{900}=30$ ms. Il tempo totale è una somma di molte variabili indipendenti, quindi per il teorema del limite centrale è approssimativamente normale, con media 1000 ms e deviazione standard 30 ms.

### S9-R1-05 · Servono addendi indipendenti {: #s9-r1-05 }

Sia $X$ un tempo di attesa esponenziale. Osserviamo **un solo** valore di $X$ e lo sommiamo a sé stesso $n$ volte: $X+X+\cdots+X=nX$. Al crescere di $n$, la distribuzione di $nX$ diventa una campana, come succede alla somma $X_1+\cdots+X_n$ di $n$ tempi indipendenti?

??? success "Risposta attesa"
    No. Moltiplicare per $n$ cambia la scala ma non la forma: $nX$ ha la stessa forma esponenziale di $X$, con il picco in zero e la coda lunga a destra, per ogni $n$. Gli addendi non sono indipendenti, anzi sono tutti uguali: nella somma c'è una sola fonte di casualità, e non ci sono scarti in su e in giù che si compensino. La campana del teorema nasce proprio dalla compensazione di molti scarti indipendenti, e per questo il teorema chiede l'indipendenza.

### S9-R1-06 · Quanto grande deve essere n? {: #s9-r1-06 }

Un libro dice: «Il teorema del limite centrale vale per $n>30$». È quello che dice il teorema?

??? success "Risposta attesa"
    No. Il teorema è un risultato al limite, per $n$ che tende all'infinito, e non fissa nessun valore di $n$ oltre il quale l'approssimazione sia buona. «$n>30$» è una regola pratica, non un teorema. Quanto deve essere grande $n$ dipende dalla distribuzione degli addendi: con addendi uniformi, simmetrici e senza code, bastano pochi addendi, mentre con addendi molto asimmetrici, come i tempi esponenziali o le variabili bernoulliane con $p$ piccolo, servono più addendi.

### S9-R1-07 · La distribuzione binomiale vista da lontano {: #s9-r1-07 }

Perché, per $n$ grande, una variabile aleatoria binomiale ha approssimativamente la distribuzione normale?

??? success "Risposta attesa"
    Perché una variabile binomiale con parametri $n$ e $p$ è una somma: è il numero di successi in $n$ prove indipendenti, cioè la somma di $n$ variabili bernoulliane indipendenti, tutte con lo stesso parametro $p$. Queste variabili sono i.i.d. e hanno varianza finita $p(1-p)$, quindi il teorema del limite centrale si applica: per $n$ grande la variabile binomiale è approssimativamente normale, con la sua media $np$ e la sua varianza $np(1-p)$.

### S9-R1-08 · Il tempo totale di cento pacchetti {: #s9-r1-08 }

Un router elabora 100 pacchetti, con tempi indipendenti. Ogni pacchetto richiede in media 2 ms, con deviazione standard 1 ms. Quanto valgono la media e la deviazione standard del tempo totale? Che forma ha, approssimativamente, la sua distribuzione?

??? success "Risposta attesa"
    La media del totale è $100\cdot2=200$ ms, per la linearità del valore atteso. La varianza, per l'indipendenza, è $100\cdot1^2=100$, quindi la deviazione standard è $\sqrt{100}=10$ ms: cresce come $\sqrt n$, non come $n$. Per il teorema del limite centrale il tempo totale, che è una somma di 100 variabili i.i.d. con varianza finita, è approssimativamente normale con media 200 ms e deviazione standard 10 ms, qualunque sia la distribuzione del tempo di un singolo pacchetto.
