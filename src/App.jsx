import React, { useMemo, useState } from 'react';
import Book from './components/Book';
import './App.css';
import { parseDoc } from "./utils/docParser";

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function App() {
  const [rawText] = useState(
    `Puisque j’ai commencé à écrire des lais, nulle peine ne me fera renoncer : je mettrai en vers toutes les aventures que je connais. J’ai bien envie de vous parler tout d’abord d’[[yonec|Yonec]], du lieu de sa naissance et de la rencontre de ses parents. Celui qui engendra [[muldumarec|Yonec]] se nommait [[muldumarec|Muldumarec]].

Jadis vivait en Bretagne un vieillard très puissant. Il était seigneur de [[caerwent|Caerwent]] et maître reconnu de tout le pays. La cité se dresse sur la Duelas et jadis les navires y passaient. Le seigneur était très âgé. Comme il devait laisser un riche héritage, il prit femme pour avoir des enfants qui hériteraient de lui. La jeune fille qu’on lui donna était de haut rang, sage et courtoise, et d’une grande beauté : il s’en éprit aussitôt, pour sa beauté. Qu’en dire de plus? Elle n’avait sa pareille d’ici à Lincoln ni de Lincoln jusqu’en Irlande. Ce fut un crime que de la lui donner.

Comme elle était belle et gracieuse, il ne songeait qu’à la surveiller. Il l’a enfermée dans son donjon, dans une grande chambre dallée, en compagnie de sa soeur, âgée et veuve, qu’il lui a donnée comme compagne pour la garder de plus près. Il y avait aussi d’autres femmes, je crois, isolées dans une autre pièce ; mais la dame n’avait pas le droit de leur adresser la parole sans l’autorisation de la vieille. Elle demeura ainsi emprisonnée plus de sept ans sans sortier du donjon pour aller voir un parent ou un ami ; et le couple n’eut aucun enfant. Quand le seigneur allait se coucher, pas le moindre chambellan, pas le moindre portier n’aurait osé entrer dans la chambre pour tenir une chandelle devant lui. La dame vivait dans la tristesse, les larmes et les soupirs. Elle perdait sa beauté, qu’elle négligeait. Elle ne souhaitait qu’une chose : mourir rapidement.

C’était aux premiers jours d’avril, quand les oiseaux font entendre leur chant. Le seigneur s’était levé de bon matin pour aller à la chasse. Il ordonne à la vieille de se lever et de fermer la porte derrière lui. Elle lui obéit puis se dirige vers une autre pièce avec son psautier, pour y lire sese versets. La dame, éveillé et en larmes, voit la lumière du soleil. S’apercevant que la vieille a quitté la chambre, elle se répand en plaintes, en soupirs, en larmes et en lamentations : “Hélas, que je suis malheureuse!” Mon destin est bien triste : je suis prisonnière dans ce donjon et n’en sortirai que morte. Mais que craint donc ce vieillard jaloux pour m’emprisonner si cruellement? Quelle folie, quelle sottise d’avoir toujours peur d’être trahi! Je ne peux pas aller à l’église pour y écouter l’office divin. Si seulement je pouvais rencontrer des gens, sortir me distraire avec lui, je lui ferais meilleur visage, même en me forçant un peu! Maudits soient mes parents et tous ceux qui m’ont donnée en mariage à ce jaloux! Elle est solide, la corde sur laquelle je tire! Il ne mourra donc jamais! On a dû le plonger dans le fleuve d’enfer au moment de son baptême : ses nerfs sont solides, comme ses veines toutes plaines de sang vigoureux! J’ai souvent entendu conter que jadis dans ce pays des aventures merveilleuses rendaient la joie aux malheureux! Les chevaliers trouvaient les femmes de leurs rêves, nobles et belles, et les dames trouvaient des amants, beaux et courtois, pruex et vaillants, sans encourir le moindre blâme, car elles étaient les seules à les voir. Si c’est possible et si quelqu’un a déjà connu pareille aventure, Dieu tout-puissant, exauce mon désir!”

Elle vient d’achever sa plainte quand elle aperçoit l’ombre d’un grand oiseau à une fenêtre étroite : elle ne sait ce que c’est. L’oiseau pénètre dans la chambre en volant : il a des lanières aux pattes et ressemble à un autour de cinqou six mues. Il se pose devant la dame : après quelque temps, quand elle l’a longtemps contemplé, il devient un beau et gracieux chevalier. La dame assiste à ce prodige : son sang ne fait qu’un tour ; de peur, elle se couvre la tête de son voile. Mais le chevalier lui adresse courtoisement la parole : “Dame, n’ayes pas peur, c’est un noble oiseau qu l’autour! Même si ce mystère vous demeure obscur, rassurez-vous et faites de moi votre ami! C’est dans ce but que je suis venu. Je vous aime et vous désire depuis bien longtemps ; je n’ai jamais aimé d’autre femme et n’en aimerai jamais d’autre que vous. Mais je ne pouvais pas vous rejoindre ni sortir de mon pays si vous ne m’appeliez d’abord. Maintenant je puis être votre ami!”

rassu’ree, la dame se découvre la tête et répond au chevalier qu’elle ferait volontiers de lui son amant s’il croyait en Dieu et si leur amour était ainsi possible. Car il est si beau qu’elle n’a jamais vu de sa vie et ne verra jamais si beau chevalier. “Dame, répond-il, vous avez raison. Pour rien au monde je ne voudrais qu’on m’accuse et qu’on me soupçonne. Je crois profondément en notre Créateur, qui nous a délivré du malheur où nous avait plongés notre père Adam en mordant dans la pomme d’amertume. Il est, sera et fut toujours vie et lumière pour les pécheurs. Si cette profession de foi est insuffisante, appelez votre chapelain! Dites que vous vous sentez malade et que vous voulez recevoir le sacrement que Dieu a établi dans le monde pour le aslut des pécheurs. Je vais prendre votre forme, recevoir le corps de Notre-Seigneur et dire mon Credo. Vous n’aurez plus la moindre crainte!” Et elle approuve ses paroles. Il se couche après d’elle dans le lit ; mais il ne veut pas la toucher, ni la serrer contre lui, ni l’embrasser.

Voici que revient la vieille, qui trouve la dame éveillée : elle lui dit qu’il est temps de se lever et veut lui apporter ses vêtements. Mais la dame dit qu’elle est malade : il faut vite lui quérir le chapelain, car elle a grand-peur de mourir. La vieille répond : “Vous attendrez!” Mon seigneur est à la chasse et personne n’entrera ici que moi!” La dame, éperdue, feint de s’évanouir. La vieille, effrayée, déverrouille la porte de la chambre et appelle le prêtre qui arrive en toute hâte avec l’hostie. Le chevalier la reçoit et boit le vin du calice. Puis le chapelain repart et la vieille referme la porte. La dame est étendue près de son ami : je n’ai jamais vu si beau couple! Ils on t bein ri et joué, parlé de leur amour, puis le chevalier a pris congé : il veut regagner son pays. Elle le prie doucement de revenir souvent la voir.

“Dame, dit-il, dès que vous le voudrez, je serai là en moins d’une heure. Mais veillez bien à observer la mesure afin que nous ne soyons pas surpris. Cette vieille nous trahira et nous guettera nuit et jour. Elle découvrira notre amour et dira tout à son seigneur. Si tout se passe comme je vous le prédis, si nous sommes ainsi trahis, je ne pourrai pas échapper à la mort.” Alors le chevaliers s’en va, laissant son amie toute joyeuse.

Le lendemain, elle se lève en bonne santé, reste gaie tout la semaine ; elle prend grand soin de sa personne et retrouve toute sa beauté. Elle dédaigne maintenant toutes les distraction et préfère rester dans sa chambre. Elle veut souvent voir son ami et prendre son plaisir avec lui : dès que son mari s’en va, de nuit, de jour, tôt ou tard, son amant répond à son désir. Que Dieu lui donne d’en jouir longtemps! La grande joie que lui donnent ces visites l’a complètement transformée.

Mais son mari, rusé s’aperçoit bien qu’elle a changé. Soupçonnant sa soeur, il l’interpelle un jour, lui dit qu’il s’émerveille de voir la dame faire tant de toilette et lui demande ce qui se passe. La vieille répond qu’elle n’en sait rien : nul ne peut parler à la dame, et elle n’a ni amant ni ami. Mais elle rest seule plus volontiers, qu’auparavant ; c’est la seule chose que la vieille ait remarquée. Le seigneur répond alors : “Ma foi, je vous crois. Voici ce que vous allez faire. Le matin, quand je serai levé et que vous aurez refermé la porte, faites semblant de sortir et laissez-la seule dans son lit. Puis cachez-vous pour l’observer et découvres les causes de cete grande joie!” Ils s’arrêtent à cette décision et se quittent. Hélas! qu’ils sont infortunés, ceux que l’on veut ainsi épier pour les trahir et leur tende un piège.

Deux jours après, à ce qu’on m’a raconté, le seigneur fait semblant de partir en voyage. Il explique à sa femme que le roi l’a convoqué mais qu’il reviendra bien vite. Il sort de la chambre en fermant la porte. Alors la vieille, qui s’était levée, s’est cachée derrière une tenture d’où elle pourra voir et entendre tout ce qu’elle a envie de savoir. La dame, étendue, ne dort pas et appelle son ami de tous ses voeux. Il arrive sans tarder, sans dépasser le délai ni l’heure. Ils sont tout aux joies de l’amour, dans leurs paroles et dans leurs gestes. Mais arrive l’heure où il doit se lever et partir. La vieille l’observe et voit comment il est arrivé, comment il est parti. Elle est épouvantée de le voir sous la forme d’un homme puis sous celle d’un autour. Alors au retour du seigneur, qui n’était pas allé bien loin, elle lui découvre le secret du chevalier, qui le plonge dans le tourment.

Il se hâte de faire fabriquer des pièges pour tuer le chevalier : il fait forger de grandes broches de fer aux pointes acérées : on ne pourrait trouver rasoir plus tranchant. Quand elles sont toutes prêtes, et garnies de pointes disposées comme les barbes d’un épi, il les place sur la fenêtre, bien fixées et bien serrées, là où le chevalier passe quand il rejoint la dame. Dieu, quel malheur qu’il ne sache quelle trahison machinent ces félons! Le lendemain de bon matin, le seigneur, levé avec le jour, déclare qu’il veut aller chasser. La vieille l’accompagne puis se recouche pour dormir, car il n’y avait pas encore de lumière. la dame, éveillée, attend celui qu’elle aime d’amour loyal et se dit qu’il pourrait maintentant venir et demeurer avec elle tout à loisir.

Dès qu’elle en a émis le voeu, il vole sans tarder jusqu’à la fenêtre ; mais les broches sont sur son passage et l’une d’elles lui transperce le corps, faisant jaillir son sang vermeil. Quand il se sont blessé à mort, il se dégage du piège, pénètre dans la chambre, se pose sur le lit devant la dame : les draps sont couverts de sang. Elle voit le sang et la plaie, qui la remplissent de désespoir et d’épouvante. “Ma douce amie, lui dit-il, je perds la vie pour vous avoir aimée. Je vous avais prédit ce qui arriverait, et que votre attitude causerait notre mort.” À ces mots, elle tombe évanouie et demeure longtemps comme morte. Il la console doucement en lui disant que sa douleur est inutile. Elle porte un enfant de lui, un fils qui sera preux et vaillant : c’est lui qui la réconfortera. Elle lui donnera le nom d’[[yonec|Yonec]] et il les vengera tous les deux en tuant son ennemi. Mais il ne peut demeurer plus longtemps car sa plaie ne cesse de saigner. Péniblement il est parti. Et elle le suit en criant sa douleur.

Elle s’échappe par une fenêtre : c’est un prodige qu’elle ne se tue pas, car elle saute d’une hauteur de vingt pieds. Vêtue de sa seule chemise, elle suit les traces du sang que le chevalier perd le long du chemin. Elle marche sans s’arrêter et voici qu’elle arrive à une colline dans laquelle il y avait une ouverture tout arrosée de sang. Elle ne peut rien voir au-delà de cette entrée. Persuadée que son ami est entré dans la colline, elle a vite fait d’y pénétrer. Malgré l’obscurité, elle poursuit tout droit son chemin et finit par sortir de la colline et se trouver dans une très belle prairie. Épouvantée de voir l’herbe toute mouillée de sang, elle suit les traces à travers la prairie.



Bientôt elle découvre une cité, entièrement close de remparts. Maisons, salles, tours, tout semble fait d’argent. Les bâtiments sont superbes. Du côté du bourg on voit les marais, les forêts et les terres en défens ; de l’autre côté, une rivière coule autour du donjon : c’est là qu’abordent les navires, ils sont plus de trois cents. Du côté de la vallée, la porte était ouverte et la dame entre dans la ville, suivant toujours les traces de sang frais à travers le bourg et jusqu’au château. Personne ne lui adresse la parole, elle ne trouve ni homme ni femme. Elle parvient au palais, dans la salle pavée qu’elle trouve ensanglantée. Elle entre dans une belle chambre, plus grande, meublée seulement d’un lit où dort un chevalier ; elle la traverse encore.

Dans la troisième chambre enfin, elle a trouvé le lit de son ami : les montants en sont d’or pur ; les draps, je ne saurais les évaluer ; les chandeliers, où des cierges brûlent nuit et jour, valent tout l’or d’une cité. Au prmier regards, elle reconnaît le chevalier, s’avance vers lui toute boulversée et tombe sur lui évanouie. Et lui, qui l'aime tant, la reçoit dans ses bras, déplorant longuement son infortune. Quand elle revient à elle, il la réconforte tendrement.

“Douce amie, je vous en conjure au nom de Dieu, allez-vous-en, fuyez d’ici! Je vais bientôt mourir, au milieu du jour. Et le deuil sera tel que si l’on vous trouvait ici, on vous ferait un mauvais parti. Les miens auront tôt fait d’apprendre que je suis mort pour l’amour de vous. Je suis très inquiet pour vous! - Amie, lui répond la dame, j’aime mieux mourir avec vous que continuer à souffrir avec mon mari. Si je retourne à lui, il me tuera!” Mais le chevalier la rassure et lui donne un petit anneau en lui expliquant qu’aussi longtemps qu’elle l’aura au doigt, son mari n’aura aucun souvenir de l’aventure et ne la tourmentera pas. Il lui confie et lui remet son épée en la conjurant de ne la donner à personne mais de la garder pour son fils.


Quand il aura grandi et sera devenu un chevalier preux et vaillant, elle l’amènera, avec son mari, à une fête où elle se rendra. Ils parviendront dans une abbaye et, devant une tombe qu’ils verront, on leur rappellera l’histoire de sa mort et du crime perpétré contre lui. Alors elle remettra l’épée à son fils et lui racontera l’aventure : comment il est né, qui l’a engendré. On verra bien comment il réagira.

Après ces recommandations, il lui donne un robe précieuse qu’il lui ordonne de revêtir et l’oblige à le quitter. Elle s’en va avec l’anneau et l’épée qui la réconfortent. Mais à la sortie de la ville, elle n’a pas parcouru une demi-lieue quand elle entend les cloches sonner et le deuil s’élever dans le château pour la mort du seigneur. elle comprend qu’il est mort et de douleur s’évanouit à quatre reprises. Revenant à elle, elle poursuit son chemin vers la colline. Elle y pénètre, la traverse et regagne son pays. Auprès de son mari elle vécut ensuite bien des jours sans jamais entendre le moindre reproche, la moindre accusation ni la moindre raillerie.

Son fils est né, il a grandi, entouré de soins et d’affection. On l’a nommé [[yonec|Yonec]]. Dans le royaume, il n’était pas de chevalier si beau, si preux ni si vaillant, si prodigue en largesses ni si généreux. Quand il en a eu l’âge, on l’a armé chevalier et la même année, écoutez ce qui est arrivé!

À la fête de saint Aaron, qu’on célèbre à Caerleon et dans bien d’autres cités, le seigneur avait été invité avec ses amis, selon la coutume du pays : il devait amener sa femme et son fils, en riche équipage. Ils sont donc partis mais il ne savent pas où les conduit le destin. Ils ont avec eux un serviteur qui les a guidés tout droit jusqu’à un château, le plus beau du monde. Il s’y trouvait une abbaye peuplée de très pieuses personnes. Le jeune homme qui les conduit à la fête les fait ici loger. On les sert dans la chambre de l’abbé, avec beaucoup d’honneurs. Ils vont le lendemain entendre la messe avant de partir. Mais l’abbé vient les prier de rester : il veut leur montrer son dortoir, son chapitre et son réfectoire. Par reconnaissance pour son hospitalité, le seigneur accède à son voeu.

Le jour même, après le repas, ils visitent donc les bâtiments de l’abbaye. En entrant dans le chapitre, ils découvrent une grande tombe, couverte d’une soierie ornée de rosaces et coupée par une broderie d’or. À la tête, aux pieds et aux côtés du mort, vingt cierges allumés, dans des chandeliers d’or fin ; des encensoirs d’améthyste répandent toute la journée de l’encens pour mieux honorer cette tombe. Les visiteurs demandent aux gens du pays qui repose dans cette tombe. Les autres se mettent alors à pleurer et à leur expliquer que c’était le meilleur, le plus fort et le plus fier, le plus beau et le plus aimé de tous les chevaliers du monde. Il avait été le roi de ce pays et jamais on n’en avait connu de plus courtois. Mais à [[caerwent|Caerwent]] il avait été pris dans un piège et tué pour l’amour d’une dame : “Depuis nous n’avons plus de seigneur, mais nous attendons depuis longtemps, selon ses ordres, le fils qu’il a eu de cette dame.”

À cette révélation la dame appelle son fils d’une voix forte : “Mon fils, dit-elle, vous avez entendu, c’est Dieu qui nous a conduits ici! C’est votre père qui repose dans cette tombe, votre père que ce vieillard a tué injustement! Maintenant je vous confie et vous remets son épée, que je garde depuis bien longtemps!” Devant tous, elle lui révèle qu’il est le fils de ce chevalier, lui explique comment son amant lui rendait visite et comment il a été tué traîtreusement par son mari : elle lui raconte toute l’aventure. Puis elle tombe évanouie sur la tombe et meurt sans prononcer d’autre parole. Quand son fils la voit morte, il coupe la tête de son beau-père : avec l’épée de son père, il a ainsi vengé et son père et sa mère.

Quand les habitants de la cité apprirent cette aventure, ils vinrent solennellement prendre le corps de la dame pour la déposer dans le tombeau, près du corps de son ami : que Dieu leur soit miséricordieux! Puis avant de quitter les lieux, ils firent d’[[yonec|Yonec]] leur seigneur.
Ceux qui entendirent raconter cette aventure, bien plus tard en tirèrent un lai, pour rappeler la peine et la douleur qu’endurèrent ces ceux amants.`
  );

  const [activeAnnotationId, setActiveAnnotationId] = useState(null);
  const [jumpRequest, setJumpRequest] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [focusedMatchIndex, setFocusedMatchIndex] = useState(0);

  const doc = useMemo(() => parseDoc(rawText), [rawText]);

  const searchIndex = useMemo(() => {
    const q = searchTerm.trim();
    if (!q) return { matchLocations: [], pageMatchBases: [] };

    const re = new RegExp(escapeRegExp(q), "gi");
    const matchLocations = [];
    const pageMatchBases = [];
    const pageMatchCounts = [];
    let running = 0;

    doc.pages.forEach((p, pageIndex) => {
      pageMatchBases[pageIndex] = running;
      const text = p.blocks
        .map((b) => {
          if (b.type === "p") {
            return b.parts.map((part) => (part.type === "text" ? part.text : part.label)).join("");
          }
          if (b.type === "image") return b.alt ?? "";
          return "";
        })
        .join("\n");

      const matches = text.match(re) ?? [];
      pageMatchCounts[pageIndex] = matches.length;
      for (let i = 0; i < matches.length; i++) {
        matchLocations.push({ pageIndex });
      }
      running += matches.length;
    });

    return { matchLocations, pageMatchBases, pageMatchCounts };
  }, [doc.pages, searchTerm]);

  const jumpTo = (anno) => {
    setActiveAnnotationId(anno.id);
    setJumpRequest({
      annotationId: anno.id,
      pageIndex: anno.pageIndex,
      ts: Date.now(),
    });
  };

  const totalMatches = searchIndex.matchLocations.length;
  const normalizedFocused =
    totalMatches === 0 ? 0 : ((focusedMatchIndex % totalMatches) + totalMatches) % totalMatches;

  const jumpToMatch = (nextIndex) => {
    if (totalMatches === 0) return;
    const normalized = ((nextIndex % totalMatches) + totalMatches) % totalMatches;
    setFocusedMatchIndex(normalized);
    setActiveAnnotationId(null);
    setJumpRequest({
      annotationId: null,
      pageIndex: searchIndex.matchLocations[normalized].pageIndex,
      ts: Date.now(),
    });
  };

  return (
    <div className="container">
      <div className="reader">
        <div className="bookWrap">
          <Book
            title="Marie de France"
            pages={doc.pages}
            activeAnnotationId={activeAnnotationId}
            jumpRequest={jumpRequest}
            searchTerm={searchTerm}
            focusedMatchIndex={totalMatches === 0 ? -1 : normalizedFocused}
            pageMatchBases={searchIndex.pageMatchBases}
            onFlipToPageIndex={(pageIndex) => {
              const q = searchTerm.trim();
              if (!q) return;
              const count = searchIndex.pageMatchCounts?.[pageIndex] ?? 0;
              if (count <= 0) return;
              const base = searchIndex.pageMatchBases?.[pageIndex] ?? 0;
              setFocusedMatchIndex(base);
            }}
            onAnnotationClick={({ id, href }) => {
              setActiveAnnotationId(id);
              if (href) window.open(href, "_blank", "noopener,noreferrer");
            }}
          />
        </div>

        <div className="toolbar toolbar--bottom">
          <div className="toolbar__group">
            <input
              className="toolbar__search"
              value={searchTerm}
              placeholder="Search…"
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setFocusedMatchIndex(0);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") jumpToMatch(normalizedFocused);
              }}
            />
            <button
              type="button"
              className="toolbar__btn"
              onClick={() => jumpToMatch(normalizedFocused - 1)}
              disabled={totalMatches === 0}
            >
              Prev
            </button>
            <button
              type="button"
              className="toolbar__btn"
              onClick={() => jumpToMatch(normalizedFocused + 1)}
              disabled={totalMatches === 0}
            >
              Next
            </button>
            <div className="toolbar__meta">
              {searchTerm.trim()
                ? `${totalMatches === 0 ? 0 : normalizedFocused + 1}/${totalMatches}`
                : ""}
            </div>
          </div>

          <div className="toolbar__group toolbar__group--wrap">
            {doc.annotations.map((a) => (
              <button
                key={a.id}
                type="button"
                className={`toolbar__chip${a.id === activeAnnotationId ? " is-active" : ""}`}
                onClick={() => jumpTo(a)}
              >
                {a.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
