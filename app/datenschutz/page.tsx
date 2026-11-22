import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "../_components/LegalShell";
import { analyticsEnabled, analyticsProducts, getAnalyticsConfig } from "../_lib/analytics";
import { posthogCookieMonths } from "../_lib/retention";

export const metadata: Metadata = { title: "Datenschutz · Witness", description: "Datenschutzerklärung für die Website, die App Witness und den Aktivierungsdienst.", robots: { index: false, follow: false } };

export default function DatenschutzPage() {
  // Section 8 describes the tags that are actually configured. With none set
  // the site loads none, and the section says so instead of describing a
  // measurement that is not running.
  const konfiguration = getAnalyticsConfig();
  const messung = analyticsEnabled(konfiguration);
  const { analytics, ads, product } = analyticsProducts(konfiguration);
  // Die beiden Google-Tags beschreibt derselbe Absatz; PostHog hat einen
  // eigenen, weil es eine andere Frage beantwortet und ein anderer Anbieter
  // ist. Ohne Google darf der Google-Absatz gar nicht erscheinen.
  const google = analytics || ads;
  // Eine Frist je Sache, die eine hat. Als Liste, weil ein Satz mit
  // ausgeschalteten Zweigen sonst sagen müsste, was es *nicht* gibt -- und
  // "keine Cookies" ist in diesem Dokument die Aussage, dass diese Seite
  // überhaupt nicht misst. Sie darf hier nicht versehentlich entstehen.
  const speicherfristen = [
    google && "die Cookies von Google laufen nach längstens 24 Monaten ab",
    analytics && "in Google Analytics werden Nutzer- und Ereignisdaten nach 14 Monaten gelöscht",
    product && `die Kennung von PostHog läuft nach ${posthogCookieMonths} Monaten ab`,
    product && "die Ereignisse in PostHog löschen wir, sobald sie für diesen Zweck nicht mehr gebraucht werden, spätestens mit der Schließung des Projekts — eine automatische Löschfrist bietet PostHog nicht an, und wir nennen hier keine, die wir nicht einhalten könnten",
    product && "auf Verlangen löschen wir die zu dir gehörenden Ereignisse, siehe Abschnitt 13",
  ].filter((frist): frist is string => Boolean(frist)).join("; ");
  // Was mit Einwilligung überhaupt etwas ablegen darf, in einem Satzteil.
  const speicherer = [analytics && "Google Analytics", ads && "Google Ads", product && "PostHog"]
    .filter((name): name is string => Boolean(name));
  const speichererSatz = speicherer.length > 1
    ? `${speicherer.slice(0, -1).join(", ")} und ${speicherer[speicherer.length - 1]}`
    : speicherer[0];
  const werkzeuge = analytics && ads
    ? <><strong>Google Analytics 4</strong> und dem <strong>Conversion-Tag von Google Ads</strong></>
    : analytics
      ? <><strong>Google Analytics 4</strong></>
      : <>dem <strong>Conversion-Tag von Google Ads</strong></>;
  return <LegalShell
    page="privacy"
    eyebrow="Datenschutz"
    title="Klare Grenzen für deine Daten"
    updated="22. November 2026"
    notice={<><b>Diese Erklärung ist aus dem Code geschrieben, nicht aus einer Absicht.</b> Jede Zeile beschreibt, was die App und der Dienst heute tatsächlich tun. Sendet eine künftige Version etwas Neues, steht es hier, bevor diese Version veröffentlicht wird.</>}
  >
    <h2>1. Verantwortlicher</h2>
    <p>Ihor Skakovskyi, Ostrovského 26, 150 00 Praha 5, Tschechische Republik<br />IČO 17328691<br />E-Mail: <a href="mailto:hallo@witnessmac.com">hallo@witnessmac.com</a><br />Telefon: +420 607 643 905</p>
    <p>Ein Datenschutzbeauftragter ist nicht benannt; die gesetzlichen Voraussetzungen dafür liegen bei einem Einzelunternehmen dieser Größe und dieser Verarbeitung nicht vor. Für alle Anliegen zum Datenschutz ist die oben genannte Adresse zuständig.</p>

    <h2>2. Die kurze Fassung</h2>
    <p>Nichts, was du diktierst, verlässt deinen Mac. Nicht das Audio, nicht das Transkript, nicht der aufbereitete Text, nicht dein Wörterbuch, nicht die Namen der Programme, in die du diktierst, und nichts, was daraus abgeleitet wird. Es gibt kein Produktkonto, keine Anmeldung und keine Analyse-Software <strong>in der App</strong>.</p>
    <p><strong>Diese Website ist eine andere Sache, und das steht hier bewusst nebeneinander.</strong> Das Versprechen dieses Produkts gilt der App auf deinem Mac, nicht dieser Seite: Sie ist eine Verkaufsseite, wir bezahlen dafür, dass Menschen sie finden, und eine Verkaufsseite darf messen, wer sie besucht. Was diese Seite heute tatsächlich tut, steht in Abschnitt 8.</p>
    <p>Die App fragt außerdem einmal am Tag bei GitHub an, ob es eine neuere Version gibt (in den Einstellungen abschaltbar), und tut das auch, wenn du „Auf Updates prüfen“ drückst. Ein Update lädt sie erst, nachdem du die Installation bestätigt hast. Die vollständige Liste steht in Abschnitt 4.</p>

    <h2>3. Was auf deinem Mac bleibt</h2>
    <p>Die Spracherkennung läuft in der App, gegen ein Modell auf deiner Festplatte. Audio wird für die Dauer einer Äußerung im Arbeitsspeicher gehalten und verworfen, wenn die nächste beginnt oder du die Prüfung schließt. Es wird nicht auf die Festplatte geschrieben.</p>
    <p>Wörterbuch, Risikomarkierungen, Textaufbereitung und die Prüfansicht sind lokale Berechnungen über lokalen Text. In ihnen steckt kein Netzwerkcode.</p>
    <p><strong>Transkripte aus Dateien ab Witness 0.6.29.</strong> Wenn du eine Audio- oder Videodatei auswählst, verarbeitet dein gewähltes Sprachmodell sie auf diesem Mac. Witness legt keine Kopie der Aufnahme an. Zum Anhören einer Passage greift die App auf deine Originaldatei zu.</p>
    <p>Das fertige Transkript bleibt zusammen mit Zeitmarken, Erkennungshinweisen, gewählten Sprachen sowie Name, Pfad und Dauer der Originaldatei unter <code>~/Library/Application Support/Witness/Transcripts</code>. Notizen und Sprecherbezeichnungen werden dort gespeichert, wenn du sie hinzufügst. Die zugehörigen Daten bleiben auf dem Mac, bis du das Transkript in Witness löschst. Die Originaldatei bleibt dabei an ihrem Platz. Witness überträgt weder die Aufnahme noch ihren Pfad, das Transkript oder daraus abgeleitete Inhaltsdaten.</p>

    <h2>4. Was die App überträgt — vollständig</h2>
    <div className="legal-table">
      <table>
        <thead><tr><th>Was</th><th>Wann</th><th>An wen</th><th>Wozu</th></tr></thead>
        <tbody>
          <tr><td>Eine Anfrage nach dem Spracherkennungsmodell</td><td>Beim ersten Start, wenn das aktive Modell fehlt, oder nach „Herunterladen und auswählen“ in Einstellungen oder Einrichtung</td><td>Hugging Face und dessen Datei-/CDN-Weiterleitungen</td><td>Abruf einer statischen Datei. Nur in eine Richtung — es wird nichts hochgeladen</td></tr>
          <tr><td>Deine E-Mail-Adresse und eine Gerätekennung</td><td>Du drückst „Schlüssel anfordern“. Bei einem Abonnement geschieht das außerdem automatisch im Hintergrund, etwa einmal im Monat, wenn der Schlüssel in seiner letzten Woche ist</td><td>Unser Aktivierungsdienst unter <code>api.witnessmac.com</code></td><td>Ausstellen eines Lizenzschlüssels für diesen Mac und Erneuern eines Abonnement-Schlüssels, bevor er abläuft</td></tr>
          <tr><td>Ein Lizenzschlüssel, den du bereits hast</td><td>Du drückst „Von diesem Mac entfernen“</td><td>Derselbe Dienst</td><td>Freigeben eines der zwei Geräte, die deine Lizenz abdeckt</td></tr>
          <tr><td>Neun Ereignisse über Einrichtung und Test, jeweils mit App-Version, macOS-Haupt- und Nebenversion und einer bei der Installation erzeugten Zufallszahl</td><td>Die App wird installiert, das Sprachmodell beginnt zu laden, ist fertig oder scheitert, ein Tastendruck trifft auf das noch ladende Modell, das Mikrofon wird verweigert, ein Test beginnt, die App fragt nach einer E-Mail-Adresse oder sie zeigt die Preise, sofern du das nicht abschaltest</td><td>Derselbe Dienst</td><td>Zählen, wie viele Installationen die erste erfolgreiche Nutzung erreichen und wie viele Menschen nach dem Test weitermachen</td></tr>
          <tr><td>Eine HTTPS-Anfrage nach dem Update-Katalog; angefragte URL, IP-Adresse und User-Agent mit dem Namen und der Version von Witness und der Sparkle-Version</td><td>Einmal am Tag, solange „Automatisch nach Updates suchen“ in den Einstellungen eingeschaltet ist (Voreinstellung), und wenn du „Auf Updates prüfen“ drückst</td><td>GitHub als Host des Veröffentlichungskatalogs</td><td>Eine neuere signierte Version finden</td></tr>
          <tr><td>Eine HTTPS-Anfrage nach der signierten Update-Datei; angefragte URL, IP-Adresse und User-Agent</td><td>Du bestätigst das angebotene Update</td><td>GitHub als Host der Veröffentlichungsdatei</td><td>Die zur Installation gewählte Version laden</td></tr>
        </tbody>
      </table>
    </div>
    <p>Das ist die vollständige Liste. Die Aktivierungsanfrage hat genau zwei Felder — <code>email</code> und <code>device</code> —, und ein automatischer Test schlägt fehl, sobald ein drittes hinzukäme. Update-Anfragen enthalten weder Audio noch diktierten Text, Wörterbuch, Lizenzschlüssel, E-Mail-Adresse oder Inhalte anderer Apps. Automatische Installationen und Sparkle-Systemprofile sind abgeschaltet. Die tägliche Suche ist voreingestellt eingeschaltet und lässt sich in den Einstellungen abschalten.</p>
    <p><strong>Speicherdauer der Update-Anfragen:</strong> Wir erhalten oder speichern keine Anfrageprotokolle von GitHub. GitHub kann IP-Adressen und Anfrage-Metadaten gemäß seiner <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noreferrer">Datenschutzerklärung</a> speichern; für diese Anfragen veröffentlicht GitHub keine feste Löschfrist. Sparkle speichert seinen lokalen Update-Status auf deinem Mac, bis du die Einstellungen der App entfernst.</p>
    <p>Die Gerätekennung ist ein auf 128 Bit gekürzter, gesalzener SHA-256-Wert der Hardware-Kennung deines Macs. Sie lässt sich nicht in eine Seriennummer zurückrechnen, gilt nur für diese App und passt zu nichts außerhalb davon. Sie existiert, damit eine Lizenz zwei Macs abdeckt statt beliebig viele.</p>
    <p>Die Verbindung ist HTTPS. Ein Endpunkt ohne Verschlüsselung führt dazu, dass die App sich als nicht konfiguriert meldet, statt eine Adresse im Klartext zu senden; eine Einstellung, die das lockert, gibt es in keinem Build.</p>
    <p>Die Erklärung, die du in der App abgibst, bevor ein Bezahlvorgang öffnet — dass der Schlüssel sofort geliefert wird und du dadurch dein Widerrufsrecht verlierst —, wird <strong>nicht</strong> übertragen. Sie wird in das lokale Systemprotokoll auf deinem Mac geschrieben und sonst nirgends.</p>

    <h2>4a. Die neun Produktereignisse, Feld für Feld</h2>
    <p>Die App baut fünfzehn Ereignisse über die Einrichtung und den Lizenzverlauf. <strong>Neun davon werden gesendet</strong>: <code>installed</code>, <code>model_download_started</code>, <code>model_ready</code>, <code>model_failed</code>, <code>dictation_blocked_by_model</code>, <code>microphone_denied</code>, <code>trial_started</code>, <code>activation_requested</code> und <code>paywall_shown</code>. Die übrigen sechs werden in das lokale Systemprotokoll auf deinem Mac geschrieben und gehen nirgendwohin.</p>
    <p>Das optionale Ereignis <code>trial_started</code> kann beim ersten erfolgreichen Diktat oder beim ersten fertigen Dateitranskript ausgelöst werden. Das Ereignis enthält keine Angaben zur Aufnahme oder dazu, welche Funktion du verwendet hast.</p>
    <p>Jede Nachricht besteht aus genau dem hier und aus nichts sonst:</p>
    <pre><code>{'{"app_version":"0.4.0","event":"trial_started","install_id":"<eine zufällige UUID>","system_version":"15.0"}'}</code></pre>
    <p>Drei Ereignisse tragen ein weiteres Feld, <code>qualifier</code>, dessen Wert aus einer eigenen festen Wortliste stammt. Bei <code>paywall_shown</code> ist es einer von vier Gründen, warum die Preise gezeigt wurden. Bei <code>model_ready</code> ist es eine von vier Zeitstufen (<code>underOneMinute</code>, <code>underFiveMinutes</code>, <code>underFifteenMinutes</code>, <code>overFifteenMinutes</code>) und niemals eine Zahl von Sekunden. Bei <code>model_failed</code> ist es <code>network</code>, <code>storage</code> oder <code>other</code>, ohne Dateinamen, Pfad oder Systemmeldung. Ein sechstes Feld gibt es nicht, und ein automatischer Test schlägt fehl, wenn eines hinzukäme, ohne dass diese Seite es benennt.</p>
    <ul>
      <li><strong><code>install_id</code></strong> ist ein Zufallswert, der einmal bei der Installation erzeugt wird. Er ist aus nichts abgeleitet, nicht aus diesem Mac, nicht aus dir, nicht aus deiner Lizenz, und lässt sich deshalb weder mit der Gerätekennung oben noch mit deiner E-Mail-Adresse noch mit irgendetwas außerhalb dieses Produkts verbinden.{product && " Dieselbe Kennung dient in PostHog (Abschnitt 5) als einzige Kennung dieser Ereignisse, damit Installationen gezählt werden können und nicht nur Ereignisse. Sie ist nicht die Kennung deiner Lizenz."}</li>
      <li><strong><code>app_version</code></strong> und <strong><code>system_version</code></strong> sind, was sie sagen. Die macOS-Version nur als Haupt- und Nebenversion, weil eine seltene Build-Nummer ein Identifikator wäre.</li>
      <li><strong><code>event</code></strong> und <strong><code>qualifier</code></strong> stammen aus festen Listen in der App, und der Dienst weist alles zurück, was nicht darin steht. Nichts von dem, was du diktierst, ist darin, und nichts könnte es sein: Es gibt fünf Felder, und keines davon kann ein gesprochenes Wort tragen.</li>
    </ul>
    <p><strong>Die sechs Ereignisse zur Einrichtung werden pro Installation höchstens einmal gesendet.</strong> Das Modell wird bei jedem Start geladen und das Mikrofon bei jedem Wechsel in den Vordergrund neu abgefragt. Ein Ereignis bei jedem Mal wäre kein Schritt eines Verlaufs, sondern ein Protokoll darüber, wann dieser Mac Witness öffnet. Die App merkt sich deshalb die Namen der schon gesendeten in <code>license.json</code> unter <code>~/Library/Application Support/Witness/</code>, einer lesbaren Datei, und sendet nichts ein zweites Mal.</p>
    <p><strong>Abschalten</strong>: Einstellungen → Privatsphäre, ein Schalter, der bei der Installation eingeschaltet ist. Ausgeschaltet wird keines der neun gesendet, und sonst ändert sich nichts an der App, weder der Test noch das Diktieren noch die Lizenz.</p>
    <p><strong>Zwei davon können vor diesem Satz entstehen.</strong> <code>installed</code> wird beim ersten Start gesendet, <code>model_download_started</code>, wenn die App dabei beginnt, das Sprachmodell zu laden. Der Erststart-Bildschirm trägt den Satz über den Schalter und erscheint in derselben ersten Minute, hinter der Sprachfrage, aber neben diesen beiden Ereignissen und nicht davor. Die anderen sieben folgen auf etwas, das du getan hast. Willst du das nicht, schaltet der Schalter alle neun ab.</p>
    <p><strong>Rechtsgrundlage</strong>: Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse ist zu wissen, wie viele Installationen eine erste Diktierung erreichen und an welcher Stelle Menschen ein Produkt nicht weiter benutzen, für das wir Geld verlangen. Eine Zählung, die nur Menschen enthielte, die zugestimmt haben, würde nur die zählen, die nicht aufgehört haben; deshalb ist der Schalter bei der Installation eingeschaltet. Abgewogen ist das gegen eine Kennung, die bewusst nicht mit dir verknüpfbar ist, und eine Nachricht, die keine Inhalte tragen kann. Du kannst jederzeit mit dem Schalter oben widersprechen, ohne Folgen für den Test, die Lizenz oder das Diktieren.</p>
    <p><strong>Speicherdauer</strong>: 90 Tage, danach werden die Zeilen gelöscht. Für diese Ereignisse wird keine IP-Adresse gespeichert.{product && " Für die Weitergabe an PostHog gelten die Fristen aus Abschnitt 8."}</p>

    <h2>5. Der Aktivierungsdienst</h2>
    <p><strong>Zweck</strong>: einen Lizenzschlüssel ausstellen, ihn dir per E-Mail zusenden, dich wiedererkennen, wenn du einen zweiten Mac aktivierst oder einen ersetzt, und die Zwei-Geräte-Grenze durchsetzen.</p>
    <p><strong>Rechtsgrundlage</strong>: Art. 6 Abs. 1 lit. b DSGVO — Erfüllung des Vertrags über den Test beziehungsweise die Lizenz. Für die Aufbewahrung der Bestellkennung des Zahlungsdienstleisters zusätzlich Art. 6 Abs. 1 lit. c DSGVO, weil steuerliche Aufbewahrungspflichten daran hängen. Für die Zählung nach IP-Adresse Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse ist der Schutz des Dienstes vor automatisiertem Missbrauch.</p>
    <p><strong>Auftragsverarbeiter</strong>: Der Dienst läuft auf Cloudflare Workers, die Lizenztabelle ist eine Cloudflare-D1-Datenbank in Cloudflares Region <em>EEUR (Osteuropa)</em>. Cloudflare führt den Code aus und speichert die Tabelle; es erhält die Daten zu keinem eigenen Zweck.</p>
    {product && <><p><strong>Was der Dienst an PostHog meldet</strong>: sechs Tatsachen über das Geschäft, jeweils in dem Moment, in dem sie eintreten — ein Test wurde ausgestellt, eine Lizenz wurde gekauft, eine bezahlte Lizenz hat ihren ersten Mac erreicht, eine Lizenz wurde verlängert, eine Lizenz wurde erstattet, ein Abonnement wurde über die Website gekündigt. Sie gehen an dasselbe PostHog-Projekt in der <em>EU Cloud</em> von PostHog, das diese Website misst (Abschnitt 8), damit Tests und Verkäufe neben Besuchen und Downloads gezählt werden können. Jedes Ereignis enthält eine zufällige Kennung, die der Dienst für die Lizenz erzeugt, die Art der Lizenz, den Namen des Zahlungsdienstleisters, ob ein Kauf ein Upgrade oder das Einführungsangebot war, und — bei Zahlungen — Betrag und Währung. <strong>Es enthält keine E-Mail-Adresse, keine Gerätekennung und keine IP-Adresse</strong> und legt in PostHog kein Personenprofil an; ein Ereignis sagt also, dass eine Lizenz verkauft wurde, nicht wer sie gekauft hat. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse ist zu wissen, wie viele Tests und Verkäufe es im Zeitverlauf gibt. Die Ereignisse werden unter denselben Bedingungen gelöscht wie die PostHog-Ereignisse dieser Website.</p><p><strong>Die neun Produktereignisse aus Abschnitt 4a gibt der Dienst ebenfalls an dieses PostHog-Projekt weiter</strong>, in dem Moment, in dem er sie annimmt und speichert, damit der Weg vom Download bis zur ersten Diktierung neben den Besuchen und Downloads dieser Website zu sehen ist. Jedes trägt den Ereignisnamen, die zufällige <code>install_id</code> der App als einzige Kennung, das Wort aus <code>qualifier</code>, wo es eines gibt, sowie App-Version und macOS-Haupt- und Nebenversion, also nur das, was die App ohnehin an den Dienst sendet. Die <code>install_id</code> ist nicht die Kennung deiner Lizenz und wird mit keiner verknüpft. <strong>Es werden keine E-Mail-Adresse, keine Gerätekennung, keine Lizenzkennung und keine IP-Adresse übergeben</strong>, und PostHog legt kein Personenprofil an. Ein Ereignis, das der Dienst ablehnt oder wegen zu vieler Anfragen verwirft, wird nicht weitergegeben. Schaltest du die Produktereignisse in der App ab, erreichen sie weder den Dienst noch PostHog. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; die Löschbedingungen sind die der übrigen PostHog-Ereignisse.</p></>}
    <p><strong>Was gespeichert wird</strong> — das ist die ganze Tabelle:</p>
    <div className="legal-table">
      <table>
        <thead><tr><th>Gespeichert</th><th>Wofür</th><th>Wie lange</th></tr></thead>
        <tbody>
          <tr><td>Deine E-Mail-Adresse, kleingeschrieben</td><td>Identifiziert die Lizenz</td><td>Für die Dauer der Lizenz</td></tr>
          <tr><td>Die Gerätekennung</td><td>Die Zwei-Mac-Grenze</td><td>Für die Dauer der Lizenz oder bis du den Mac freigibst</td></tr>
          <tr><td>Art, Ausstellungsdatum, Ablauf, Schlüssel-ID</td><td>Was ausgestellt wurde</td><td>Für die Dauer der Lizenz</td></tr>
          <tr><td>Die Bestellkennung des Zahlungsdienstleisters</td><td>Abgleich einer Zahlung, Rechnungen</td><td>So lange das Steuerrecht es verlangt</td></tr>
          <tr><td>Deine IP-Adresse, als Zähler</td><td>Begrenzung der Anfragen, gegen Missbrauch</td><td>24 Stunden, als Zahl und nicht als Protokoll</td></tr>
          <tr><td>Kennungen deines Kaufs beim Zahlungsdienstleister</td><td>Eine spätere Verlängerung oder Erstattung deiner Lizenz zuordnen und nicht der von jemand anderem</td><td>Für die Dauer der Lizenz</td></tr>
        </tbody>
      </table>
    </div>
    <p>Der Lizenzschlüssel selbst wird nicht gespeichert. Er wird aus den Feldern oben neu erzeugt, wenn du ihn erneut anforderst — deshalb bekommst du beim zweiten Mal denselben Schlüssel und keinen zweiten.</p>

    <h2>6. Zahlung</h2>
    <p>Der Bezahlvorgang läuft bei <strong>Stripe</strong> als Zahlungsdienstleister; die Rechnung stellen wir aus, über Stripe. Für die Zahlungsabwicklung ist Stripe eigenständig verantwortlich; es gilt die Datenschutzerklärung von Stripe.</p>
    <p>Die App öffnet selbst keine Bezahlseite und sieht keine Kartendaten: Die Kaufknöpfe übergeben eine Adresse an deinen Browser. An unseren Aktivierungsdienst gibt Stripe die Adresse weiter, mit der du gekauft hast, sowie Kennungen der Bestellung. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO.</p>
    <p><strong>Kündigung und Abonnementverwaltung.</strong> Das Formular „Verträge hier kündigen“ nimmt deine E-Mail-Adresse entgegen und gibt sie an unseren Aktivierungsdienst weiter, der damit das Abonnement bei Stripe zum Ende des bezahlten Zeitraums beendet und dir die Bestätigung mailt. Die Adresse steht dabei höchstens 24 Stunden als Zählerschlüssel in der Begrenzung gegen Missbrauch. „Abonnement verwalten“ führt dich auf die Anmeldeseite von Stripes Kundenportal; dort verarbeitet Stripe deine Daten in eigener Verantwortung. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO.</p>

    <h2>7. E-Mail</h2>
    <p>Lizenzschlüssel versenden wir über <strong>Resend</strong> als Auftragsverarbeiter; der technische Versand läuft über Amazon SES in der Region <em>eu-west-1 (Irland)</em>. Absenderadresse ist <code>keys@witnessmac.com</code>. Diese Mails sind Vertragskommunikation nach Art. 6 Abs. 1 lit. b DSGVO. Werbung an eine hier erhobene Adresse würde eine eigene, getrennt eingeholte Einwilligung voraussetzen; wir versenden keine.</p>
    <p>Eingehende Mail an <code>hallo@</code>, <code>keys@</code> und <code>dmarc@</code> nimmt Cloudflare Email Routing entgegen und leitet sie an ein privates Postfach des Anbieters bei Google (Gmail) weiter. Schreibst du uns, verarbeiten wir deine Nachricht und deine Adresse, um sie zu beantworten (Art. 6 Abs. 1 lit. b beziehungsweise lit. f DSGVO), und bewahren den Vorgang so lange auf, wie er für Rückfragen oder gesetzliche Pflichten nötig ist.</p>

    <h2>8. Diese Website</h2>
    {messung ? <>
    {google && <p>Diese Seite misst mit {werkzeuge}, welche Anzeige und welcher Suchbegriff zu einem Besuch und zu einer angeforderten Lizenz geführt haben. Anbieter ist Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland.</p>}
    {product && <><p>Mit <strong>PostHog</strong> messen wir außerdem, wie diese Seite benutzt wird: über welche Seite du hierher gekommen bist, welche Unterseiten du aufrufst, welche Knöpfe und Links du anklickst, wie weit du liest und ob der Download gestartet ist. Das beantwortet, woran diese Seite scheitert — nicht, wer du bist.</p>
    <p>Anbieter ist die <strong>PostHog, Inc.</strong>, 2261 Market Street #4008, San Francisco, CA 94114, USA, für uns als Auftragsverarbeiter. Die Ereignisse werden in PostHogs <em>EU Cloud</em> in Frankfurt am Main verarbeitet und gespeichert. Die Anfragen laufen nicht direkt dorthin, sondern über <code>witnessmac.com/ingest</code> und damit über unseren eigenen Server: Deine IP-Adresse geben wir dabei weiter, damit das Land bestimmt werden kann, die Cookies dieser Seite dagegen nicht. <strong>Sitzungsaufzeichnungen sind abgeschaltet</strong> — es entsteht kein Video deines Besuchs und keine Aufnahme deiner Mausbewegungen.</p></>}
    <p><strong>Ohne deine Einwilligung</strong> speichern diese Werkzeuge nichts auf deinem Gerät und lesen nichts von dort aus — das Abzeichen von Product Hunt weiter unten ist die eine Ausnahme, und sie steht dort. Gemessen wird trotzdem, aber ohne Wiedererkennung: {google ? "Das Google-Tag sendet gekürzte IP-Adresse, aufgerufene Seite, Gerät und Browser sowie die Klickkennung der Anzeige aus der Adresszeile. " : ""}{product ? "PostHog läuft dann ganz ohne Ablage auf deinem Gerät — die Ereignisse eines Besuchs hängen nur so lange zusammen, wie der Tab offen ist, und beim nächsten Besuch bist du eine unbekannte Person. " : ""}Gemeldet wird dabei, dass die Downloadseite <code>/danke</code> geöffnet wurde. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse ist zu wissen, wofür wir Werbung bezahlen und woran diese Seite scheitert. Du kannst dem nach Art. 21 DSGVO widersprechen.</p>
    <p><strong>Mit deiner Einwilligung</strong> dürfen {speichererSatz} zusätzlich Cookies setzen und auslesen und deine Besuche einander zuordnen{product ? "; PostHog legt seine Kennung unter dem Namen ph_…_posthog in der lokalen Ablage deines Browsers und in einem Cookie desselben Namens ab" : ""}. Rechtsgrundlage ist § 25 Abs. 1 TDDDG für das Speichern auf deinem Gerät und Art. 6 Abs. 1 lit. a DSGVO für die Verarbeitung. Deine Entscheidung liegt in der lokalen Ablage deines Browsers unter <code>witness.consent</code>; ändern kannst du sie jederzeit über <em>Cookie-Einstellungen</em> im Fuß jeder Seite, mit Wirkung für die Zukunft.{product ? " Widerrufst du sie, wird die Kennung von PostHog gelöscht und weiterhin ohne Ablage gemessen." : ""}</p>
    <p><strong>Was dabei nicht verarbeitet wird</strong>: nichts aus der App. Kein Audio, kein Transkript, kein Wörterbuch, keine Programme, in die du diktierst. Die App enthält keinen dieser Tags, und die Ereignisse aus Abschnitt 4a gehen an unseren eigenen Dienst und nicht an Google{product ? ". Die App ruft PostHog nie selbst auf; der Dienst gibt die Ereignisse weiter, wie Abschnitt 5 beschreibt" : ""}.</p>
    <p><strong>Speicherdauer</strong>: {speicherfristen}.</p>
    <p><strong>Drittland</strong>: {google ? "Google verarbeitet Daten auch in den Vereinigten Staaten. Grundlage sind die Standardvertragsklauseln der Europäischen Kommission und der Angemessenheitsbeschluss zum EU-US Data Privacy Framework, unter dem Google LLC zertifiziert ist. " : ""}{product ? "PostHog speichert die Ereignisse dieser Seite in der Europäischen Union; Mutterkonzern ist die PostHog, Inc. in den Vereinigten Staaten, und Grundlage einer Übermittlung dorthin sind die Standardvertragsklauseln der Europäischen Kommission. " : ""}Ein Zugriff US-amerikanischer Behörden lässt sich nicht ausschließen.</p>
    </> : <p>Diese Website lädt derzeit <strong>keine Analyse-, Werbe- oder Tracking-Skripte</strong> und setzt <strong>keine Cookies</strong>. Es gibt deshalb auch kein Einwilligungsbanner: Es gäbe nichts, worin eingewilligt werden könnte.</p>}
    <p><strong>Ein eingebundenes Bild von einem fremden Server</strong>: Im Vertrauensband der Startseite steht das Abzeichen von <strong>Product Hunt</strong>. Es liegt nicht bei uns, sondern wird von <code>api.producthunt.com</code> geladen, damit die Stimmenzahl darauf die aktuelle ist. Dein Browser ruft es beim Laden der Seite ab; Product Hunt erfährt dabei die Verbindungsdaten dieses Abrufs — IP-Adresse, Zeitpunkt, Browser und die Seite, von der aus abgerufen wird — und setzt dabei ein Cookie von Cloudflare (<code>__cf_bm</code>, rund eine halbe Stunde) zur Abwehr automatisierter Abrufe. Anbieter ist die Product Hunt, Inc. in den Vereinigten Staaten; es gilt deren Datenschutzerklärung, und ein Zugriff dortiger Behörden lässt sich nicht ausschließen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse ist, die Bewertung des Produkts dort zu zeigen, wo sie abgegeben wurde. Du kannst dem nach Art. 21 DSGVO widersprechen. Das Abzeichen misst nichts, erkennt dich nicht wieder und erfährt nichts über deinen Besuch außer diesem einen Abruf.</p>
    <p><strong>Ein Rabatt über den Link eines Partners</strong>: Öffnest du diese Seite über den Link eines Partners, mit dem wir einen Rabattcode vereinbart haben (etwa <code>?ref=tamara</code>), legt sie das Cookie <code>witness_offer</code> an. Es enthält nur den Namen des Partners, keine Kennung, und läuft mit dem Ende des Angebots ab. Öffnest du später aus der App die Bezahlseite, führt der Weg über <code>witnessmac.com/buy</code>: Unser Server liest das Cookie und trägt den Code auf der Bezahlseite von Stripe für dich ein. Stripe erfährt dadurch, welcher Code verwendet wurde, genau wie bei einer Eingabe von Hand, und daran bemisst sich, was der Partner von uns erhält. Zum Messen deines Besuchs wird das Cookie nicht verwendet. Rechtsgrundlage ist § 25 Abs. 2 Nr. 2 TDDDG, weil der Rabatt, mit dem du die Seite geöffnet hast, ohne das Cookie nicht bis zur Bezahlung reicht, und Art. 6 Abs. 1 lit. b DSGVO. Du kannst es jederzeit in deinem Browser löschen; den Code gibst du dann auf der Bezahlseite von Hand ein.</p>
    <p>Sonst bindet die Seite keine Schriften, Karten oder Videos von fremden Servern ein.</p>
    <p>Sie wird von <strong>Cloudflare</strong> ausgeliefert (Auftragsverarbeiter). Beim Abruf verarbeitet die Infrastruktur die technisch notwendigen Verbindungsdaten — IP-Adresse, Zeitpunkt, angeforderte Adresse, übertragene Datenmenge, Statuscode und User-Agent —, um die Seite auszuliefern und den Betrieb gegen Angriffe abzusichern. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; das berechtigte Interesse ist der sichere und funktionsfähige Betrieb der Website. Diese Verbindungsdaten werden nicht zu Profilen zusammengeführt und nicht mit anderen Daten verknüpft.</p>

    <h2>9. Sprachmodelle und lokale Besprechungsnotizen</h2>
    <p>Das erste Modell wird bei der Einrichtung geladen. In den Einstellungen oder im optionalen letzten Einrichtungsschritt kannst du Whisper large-v3 turbo (etwa 1,64 GB), Whisper large-v3 (etwa 3,20 GB), Parakeet Ultra (etwa 632 MB) oder Parakeet TDT v3 (etwa 483 MB) wählen. Sie unterscheiden sich in Geschwindigkeit, Sprachen und Erkennung; ein größeres Modell ist nicht zwangsläufig genauer. Diktat und Notetaker verwenden dasselbe gewählte Modell. Während ein anderes Modell lädt, bleibt das aktuelle nutzbar; die fertige Auswahl wird nach Neustart und lokaler Vorbereitung angewendet.</p>
    <p>Die Dateien stammen aus den öffentlichen Hugging-Face-Repositories <code>argmaxinc/whisperkit-coreml</code>, <code>FluidInference/parakeet-ultra-coreml</code> und <code>FluidInference/parakeet-tdt-0.6b-v3-coreml</code>, einschließlich Datei-/CDN-Weiterleitungen. Anfragen enthalten öffentliches Repository, Revision und Dateipfad, IP-Adresse und übliche HTTP-/TLS-Verbindungsdaten. Installationskennung, gewählte Sprachen, Audio, Transkript, Zwischenablage und App-Inhalte werden nicht übertragen. Zweck ist die Modellbereitstellung; Rechtsgrundlage bleibt Art. 6 Abs. 1 lit. b DSGVO. Wir speichern dafür keine serverseitigen Anfrageprotokolle. Hugging Face und dessen Auslieferungsinfrastruktur bestimmen ihre eigene Protokollspeicherung gemäß der <a href="https://huggingface.co/privacy" rel="noreferrer">Datenschutzerklärung von Hugging Face</a>; eine feste Löschfrist für diese Anfragen ist nicht veröffentlicht.</p>
    <p>Geladene Modelle bleiben bis zur Entfernung auf deinem Mac. Inaktive Modelle kannst du in den Einstellungen in den Papierkorb verschieben; fertige Dateien können nach einem abgebrochenen Download weiterverwendet werden. macOS verwaltet einen eigenen Kompilierungs-Cache. Lokale Einstellungen behalten das aktive Modell, eine fertig geladene ausstehende Auswahl und eine Vorbereitungsmarkierung, bis sie ersetzt, abgebrochen, die Vorbereitung abgeschlossen oder App-Daten entfernt werden. Download- und Bereitschaftsmitteilungen sind lokale macOS-Mitteilungen und enthalten nur Modellname und Status.</p>
    <p><strong>Notetaker ist eine Demo.</strong> Die Sprechertrennung wird noch verbessert; Sprecherzuordnungen können ungenau sein. Das zugehörige Modell ist in der App enthalten und läuft lokal. Eine Besprechungsnotiz entsteht erst nach deinem Start; Erkennung und Vorschläge starten keine Aufnahme. Audio und Sprecher-Embeddings bleiben im Arbeitsspeicher. Transkript, Zeitstempel, Sprecherzuordnungen, lokale Unsicherheitshinweise und manuelle Korrekturen bleiben unter <code>~/Library/Application Support/Witness/Meetings</code>, bis du die Notiz endgültig löschst. Das ist nicht rückgängig zu machen. Audio wird nicht gespeichert, Teilnehmeridentitäten werden nicht importiert und diese Inhalte werden nicht hochgeladen. Du musst für erforderliche Hinweise oder Einwilligungen der aufgenommenen Personen sorgen; Witness benachrichtigt sie nicht für dich.</p>

    <h2>10. Die sechs Ereignisse, die nicht übertragen werden</h2>
    <p>Die App baut fünfzehn Ereignisse über die Einrichtung und den Lizenzverlauf, etwa installiert, Modell bereit, Test gestartet, Schlüssel angefordert. <strong>Neun davon werden gesendet</strong>; Abschnitt 4a sagt genau welche und genau was darin steht. <strong>Die übrigen sechs werden nicht übertragen</strong>: Sie werden in das lokale Systemprotokoll auf deinem Mac geschrieben und bleiben dort.</p>
    <p>Der Typ, aus dem sie gebaut werden, hat kein Freitextfeld, in das ein Transkript auch versehentlich geraten könnte. Jede weitere Änderung geschieht mit einer neuen Zeile in der Tabelle in Abschnitt 4 und einem Schalter, den du erreichst — nicht stillschweigend.</p>
    <p>Absturzberichte sammeln wir nicht. macOS kann dir anbieten, Apple einen Bericht zu senden; das ist eine Sache zwischen dir und Apple, und diese App liest ihn weder noch fordert sie ihn an.</p>

    <h2>11. Keine automatisierte Entscheidungsfindung</h2>
    <p>Es findet keine automatisierte Entscheidungsfindung einschließlich Profiling im Sinne von Art. 22 DSGVO statt.</p>

    <h2>12. Übermittlung in Drittländer</h2>
    <p>Cloudflare, Stripe, Resend, Amazon Web Services, Hugging Face{product ? ", PostHog" : ""} und Google (Gmail, und bei erteilter Einwilligung Analytics und Ads) sind Unternehmen mit Sitz oder Mutterkonzern in den Vereinigten Staaten. Auch wo die Daten in der EU gespeichert werden — bei uns die Lizenztabelle in Cloudflares Region Osteuropa und der Mailversand über Irland —, ist ein Zugriff aus einem Drittland nicht ausgeschlossen. Solche Übermittlungen stützen wir auf die Standardvertragsklauseln der Europäischen Kommission und, soweit der jeweilige Anbieter danach zertifiziert ist, auf den Angemessenheitsbeschluss zum EU-US Data Privacy Framework.</p>

    <h2>13. Deine Rechte</h2>
    <ul>
      <li><strong>Auskunft</strong> über die zu dir gespeicherten Daten (Art. 15 DSGVO)</li>
      <li><strong>Berichtigung</strong> unrichtiger Daten (Art. 16 DSGVO)</li>
      <li><strong>Löschung</strong> (Art. 17 DSGVO)</li>
      <li><strong>Einschränkung</strong> der Verarbeitung (Art. 18 DSGVO)</li>
      <li><strong>Datenübertragbarkeit</strong> (Art. 20 DSGVO)</li>
      <li><strong>Widerspruch</strong> gegen Verarbeitungen auf Grundlage berechtigter Interessen (Art. 21 DSGVO)</li>
      <li><strong>Widerruf einer Einwilligung</strong> mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO)</li>
    </ul>
    <p>Eine E-Mail an <a href="mailto:hallo@witnessmac.com">hallo@witnessmac.com</a> genügt. Es gibt kein Formular und kein Konto, in dem du dich dafür anmelden müsstest.</p>
    <p><strong>Löschung, und was sie bedeutet</strong>: Auf Verlangen wird dein Datensatz im Aktivierungsdienst gelöscht; erhalten bleibt nur eine anonymisierte Bestellzeile, wo eine Rechnung das verlangt. Die Folge ist wichtig, weil sie sich nicht rückgängig machen lässt: Für diese Adresse kann danach kein weiterer Schlüssel mehr ausgestellt werden, ein später ersetzter Mac also nicht mehr aktiviert werden. Schlüssel, die bereits auf deinen Macs sind, arbeiten weiter — sie werden auf dem Mac gegen eine Signatur geprüft, ohne Verbindung.</p>

    <h2>14. Beschwerderecht</h2>
    <p>Du kannst dich bei einer Datenschutzaufsichtsbehörde beschweren. Für uns zuständig ist das tschechische Amt für den Schutz personenbezogener Daten, Úřad pro ochranu osobních údajů, Pplk. Sochora 27, 170 00 Praha 7, <a href="https://uoou.gov.cz" rel="noreferrer">uoou.gov.cz</a>. Du kannst dich auch an die Aufsichtsbehörde deines Wohnsitzes oder deines Arbeitsplatzes wenden.</p>

    <h2>15. Bereitstellungspflicht</h2>
    <p>Du bist nicht verpflichtet, uns Daten bereitzustellen. Ohne E-Mail-Adresse kann jedoch kein Test- oder Lizenzschlüssel ausgestellt und zugestellt werden, weil die Lizenz an diese Adresse gebunden ist; ohne Gerätekennung ließe sich die Zwei-Mac-Grenze nicht durchsetzen.</p>

    <h2>16. Kinder</h2>
    <p>Das Produkt richtet sich nicht an Kinder und fragt nichts über das Alter ab.</p>

    <h2>17. Änderungen dieser Erklärung</h2>
    <p>Die Tabelle in Abschnitt 4 ist das Versprechen. Sendet eine künftige Version etwas, das nicht darin steht, wird diese Erklärung geändert, <em>bevor</em> jene Version veröffentlicht wird — und die Anfrage der App bleibt genau so weit, wie diese Erklärung reicht.</p>
    <p>Wie sich das auf den Vertrag auswirkt, steht in den <Link href="/agb">Vertrags- und Lizenzbedingungen</Link>.</p>
  </LegalShell>;
}
