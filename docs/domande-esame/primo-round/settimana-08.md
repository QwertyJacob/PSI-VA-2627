---
description: Le otto domande del primo round dell'esame orale sulla Settimana 8, ciascuna con le idee che una risposta corretta deve contenere.
---

[:material-book-open-variant: Apri la dispensa della Settimana 8](../../settimana_08/index.md){ .md-button }

# Settimana 8 — Domande d'esame del primo round

Questa pagina raccoglie le otto domande del primo round dell'esame orale che riguardano la [Settimana 8](../../settimana_08/index.md). Sono domande sui fondamenti: definizioni, distinzioni, ragionamenti da ricostruire e qualche piccolo calcolo. All'esame si estraggono due domande e scegli tu a quale rispondere: hai 30 secondi per leggerle e scegliere, e poi un minuto e mezzo per rispondere a voce. Gli argomenti sono quelli indicati nel [perimetro d'esame](../../settimana_08/index.md#esame) all'inizio della dispensa.

!!! info "Che cosa significa «risposta attesa»"
    Sotto ogni domanda trovi la risposta attesa. «Attesa» non significa che devi rispondere esattamente con quelle parole, né nello stesso ordine. Significa che una risposta corretta contiene quelle idee principali, perché sono loro a sostenerla. Puoi usare parole tue, un esempio diverso o un altro ordine: conta che le idee ci siano e che siano giuste.

Per studiare conviene provare prima a rispondere da soli, a voce e senza guardare, come si farebbe all'esame. Solo dopo si apre la risposta attesa e si controlla quali idee mancavano. Per questo le risposte sono chiuse: si aprono con un clic sul titolo.

La sezione [Domande d'esame](../index.md) raccoglie anche le domande delle altre settimane; la pagina [Come si svolge l'esame](../svolgimento.md) spiega come è fatto il secondo round.

Ogni domanda ha un codice. Per esempio, S8-R1-07 indica la settimana 8, il primo round e la domanda numero 7.

## Le domande

### S8-R1-01 · Un tetto per i tempi lunghi {: #s8-r1-01 }

Il tempo di risposta di un server ha media 200 ms, e della sua distribuzione non si sa altro. Che cosa puoi dire sulla probabilità che una richiesta duri almeno 2 secondi? Perché qui si può usare la disuguaglianza di Markov?

??? success "Risposta attesa"
    Si può usare la disuguaglianza di Markov perché un tempo di risposta non è mai negativo e la soglia, 2000 ms, è positiva; della variabile basta conoscere la media. Dà $P(T\ge2000)\le200/2000=0{,}1$: al più una richiesta su dieci dura almeno 2 secondi, cioè almeno dieci volte la media. È un limite superiore, valido per qualunque distribuzione con media 200 ms, e non il valore della probabilità, che può essere molto più piccolo.

### S8-R1-02 · Markov e i valori negativi {: #s8-r1-02 }

La temperatura minima di gennaio in una città ha media 2 °C. Un collega usa la disuguaglianza di Markov e conclude che una minima di almeno 10 °C ha probabilità al più 2/10 = 0,2. Che cosa sbaglia?

??? success "Risposta attesa"
    La disuguaglianza di Markov vale soltanto per variabili che non assumono mai valori negativi, e una temperatura in gradi Celsius può essere negativa. Nella media i valori negativi compensano quelli positivi, quindi una media bassa non impedisce che i valori alti siano frequenti. Per esempio, una variabile che vale −6 oppure 10, con probabilità 1/2 ciascuno, ha media $(-6+10)/2=2$, ma arriva a 10 con probabilità 1/2, molto più del 20% che il collega crede garantito. La sua conclusione, quindi, non è dimostrata.

### S8-R1-03 · Una garanzia con la varianza {: #s8-r1-03 }

La durata di una compilazione ha media 60 s e deviazione standard 5 s, e la forma della distribuzione non è nota. Che cosa puoi garantire sulla probabilità che una compilazione duri tra 45 e 75 secondi? Che cosa serve sapere della variabile, in più rispetto alla disuguaglianza di Markov?

??? success "Risposta attesa"
    L'intervallo da 45 a 75 secondi è $60\pm15$, cioè la media più o meno $k=3$ deviazioni standard. Per la disuguaglianza di Čebyšëv nella forma complementare, la probabilità di restare a meno di $3\sigma$ dalla media è almeno $1-1/3^2=8/9\approx0{,}89$: almeno l'89% delle compilazioni dura tra 45 e 75 secondi, qualunque sia la forma della distribuzione. Rispetto a Markov serve conoscere anche la varianza, ma non serve che la variabile sia non negativa.

### S8-R1-04 · Due deviazioni standard: 75% o 95%? {: #s8-r1-04 }

La disuguaglianza di Čebyšëv garantisce che entro due deviazioni standard dalla media cada almeno il 75% della probabilità, mentre per la distribuzione normale è il 95%. C'è una contraddizione? Perché il limite di Čebyšëv è più basso?

??? success "Risposta attesa"
    Non c'è contraddizione: il 95% è più del 75%, quindi la distribuzione normale rispetta il limite. Il 95% vale soltanto per la distribuzione normale; il 75% di Čebyšëv, cioè $1-1/2^2$, vale per qualunque distribuzione con quella media e quella varianza. Un limite che deve valere per tutte le distribuzioni, anche le più sfavorevoli, è per forza più largo.

### S8-R1-05 · La varianza di una differenza {: #s8-r1-05 }

Se $X$ e $Y$ sono indipendenti, quanto vale $\operatorname{Var}(X-Y)$? Perché non è $\operatorname{Var}(X)-\operatorname{Var}(Y)$?

??? success "Risposta attesa"
    Vale $\operatorname{Var}(X)+\operatorname{Var}(Y)$, la somma delle varianze. Si scrive $X-Y=X+(-1)\cdot Y$: la variabile $-Y$ è indipendente da $X$, e per la regola dei cambi di scala $\operatorname{Var}(-Y)=(-1)^2\operatorname{Var}(Y)=\operatorname{Var}(Y)$; la regola della somma di variabili indipendenti dà allora $\operatorname{Var}(X)+\operatorname{Var}(Y)$.

### S8-R1-06 · Variabili i.i.d. {: #s8-r1-06 }

Che cosa vuol dire che le variabili $X_1,\dots,X_n$ sono i.i.d.? Fai un esempio, e poi un esempio di due variabili con la stessa distribuzione che non sono indipendenti.

??? success "Risposta attesa"
    Vuol dire che sono indipendenti e identicamente distribuite. Sono indipendenti se sapere che cosa è uscito in alcune di esse non cambia le probabilità delle altre: la probabilità che assumano insieme certi valori è il prodotto delle probabilità dei singoli valori. Sono identicamente distribuite se hanno tutte la stessa distribuzione, e quindi la stessa media e la stessa varianza. L'esempio tipico sono i risultati di lanci ripetuti di un dado. Le due proprietà sono diverse: se $X$ è il risultato di un dado e $Y=7-X$ è la faccia opposta, $Y$ ha la stessa distribuzione di $X$, uniforme da 1 a 6, ma conoscendo $X$ si conosce $Y$ con certezza, quindi le due variabili non sono indipendenti.

### S8-R1-07 · La media di sedici misure {: #s8-r1-07 }

Un sensore misura una temperatura con errori casuali indipendenti, di deviazione standard 2 °C. Qual è la deviazione standard della media di 16 misure? Perché, per dimezzarla, servono quattro volte più misure?

??? success "Risposta attesa"
    La media di $n$ misure indipendenti ha deviazione standard $\sigma/\sqrt n$, quindi con 16 misure vale $2/\sqrt{16}=2/4=0{,}5$ °C. La media è una variabile aleatoria: un'altra serie di 16 misure darebbe un'altra media, ma più concentrata attorno al valore vero di una misura singola. Poiché la deviazione standard scende come $1/\sqrt n$ e non come $1/n$, per dimezzarla bisogna raddoppiare $\sqrt n$, cioè moltiplicare $n$ per 4: con 64 misure si scende a $2/8=0{,}25$ °C.

### S8-R1-08 · La frazione di 6 {: #s8-r1-08 }

Lanci molte volte un dado equilibrato. Che cosa dice la legge dei grandi numeri sulla frazione di lanci che danno 6? Vuol dire che ogni sei lanci esce un 6?

??? success "Risposta attesa"
    Dice che, lanciando il dado sempre più volte, la frazione di 6 si avvicina a 1/6; non dice che ogni sei lanci esce un 6, perché i lanci sono indipendenti e in sei lanci può anche non uscirne nessuno. In modo preciso: la frazione di 6 nei primi $n$ lanci è la media di $n$ variabili i.i.d. che valgono 1 se esce 6 e 0 altrimenti, ciascuna con media 1/6, e per la legge dei grandi numeri la probabilità che questa media si allontani da 1/6 più di una distanza fissata, piccola quanto si vuole, va a zero al crescere di $n$.
