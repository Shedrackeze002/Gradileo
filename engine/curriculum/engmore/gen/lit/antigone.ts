/**
 * Antigone, Sophocles (first performed in Athens about 441 BC). Quotations from the translation by
 * R. C. Jebb (1891), which is in the public domain, as given by the Internet Classics Archive.
 * A Greek tragedy has no acts: its scenes (episodes) come between the songs of the chorus, so the
 * places named here are the prologue, the five episodes and the exodos, the closing scene.
 */
import type { LitText } from '../literature.ts';

export const ANTIGONE: LitText = {
  title: 'Antigone',
  author: 'Sophocles',
  date: 'first performed in Athens about 441 BC',
  source: 'Sophocles, Antigone, translated by R. C. Jebb (1891). Quoted from the Internet Classics Archive, classics.mit.edu/Sophocles/antigone.html.',
  part: 'Scene',
  characters: [
    { name: 'Antigone', is: 'the daughter of Oedipus, who buries her brother Polyneices against the king’s order' },
    { name: 'Ismene', is: 'Antigone’s sister, who is too afraid to break the law but later asks to share her punishment' },
    { name: 'Creon', is: 'the new king of Thebes, Antigone’s uncle, who forbids the burial of Polyneices' },
    { name: 'Haemon', is: 'Creon’s son, who is engaged to Antigone and pleads with his father to spare her' },
    { name: 'Teiresias', is: 'the blind prophet, who warns Creon that the gods are angry with his decree' },
    { name: 'Eurydice', is: 'Creon’s wife, who takes her own life when she hears that her son is dead' },
    { name: 'the Guard', is: 'the nervous soldier who reports the secret burial and later brings Antigone to Creon' },
    { name: 'the Chorus', is: 'the elders of Thebes, who comment on the action in their songs and advise the king' },
    { name: 'the Messenger', is: 'the servant who tells of the deaths of Antigone and Haemon in the tomb' },
  ],
  events: [
    { where: 'the prologue', what: 'Antigone asks Ismene to help her bury their brother Polyneices, and Ismene refuses.' },
    { where: 'the first episode', what: 'Creon announces that Eteocles will be buried with honour and Polyneices left for the dogs and birds.' },
    { where: 'the first episode', what: 'A guard reports that someone has secretly sprinkled dust over the body of Polyneices.' },
    { where: 'the second episode', what: 'The guards catch Antigone at the body, and she tells Creon that she buried her brother on purpose.' },
    { where: 'the second episode', what: 'Ismene asks to share Antigone’s punishment, but Antigone will not let her.' },
    { where: 'the third episode', what: 'Haemon pleads with his father to spare Antigone, and leaves in anger when Creon refuses.' },
    { where: 'the fourth episode', what: 'Antigone mourns her fate as she is led away to be shut alive in a rocky tomb.' },
    { where: 'the fifth episode', what: 'Teiresias warns Creon that the gods are angry, and Creon at last agrees to give way.' },
    { where: 'the exodos', what: 'A messenger reports that Antigone has hanged herself in the tomb and Haemon has killed himself beside her.' },
    { where: 'the exodos', what: 'Eurydice takes her own life, and Creon is left blaming himself for every death.' },
  ],
  themes: ['Law and conscience', 'Family and loyalty', 'Pride and stubbornness', 'Power and authority', 'Men and women', 'Fate and the gods'],
  quotations: [
    {
      text: 'I will bury him: well for me to die in doing that.',
      who: 'Antigone', where: 'the prologue', lead: 'Antigone answers her sister, who will not help her:', theme: 'Family and loyalty',
      reading: 'Antigone puts her duty to her dead brother above her own life, so she is ready to die for the burial.',
      misreadings: [
        'Antigone is afraid of dying, so she decides to leave the burial to Ismene and stay safely at home.',
        'Antigone means that she will be buried beside her brother one day, when she dies of old age.',
        'Antigone has changed her mind about the burial, and she promises Ismene that she will obey the king.',
      ],
    },
    {
      text: 'nor deemed I that thy decrees were of such force, that a mortal could override the unwritten and unfailing statutes of heaven.',
      who: 'Antigone', where: 'the second episode', lead: 'Creon asks Antigone how she dared to break his law:', theme: 'Law and conscience',
      reading: 'Antigone sets the gods’ unwritten laws above a king’s decree, so she believes she was right to disobey him.',
      misreadings: [
        'Antigone admits that Creon’s law is stronger than the gods’ laws, and she asks the king for forgiveness.',
        'Antigone complains that Creon’s law was never written down, so she did not know that burial was forbidden.',
        'Antigone means that the gods have no laws at all, so every person must decide for themselves what is right.',
      ],
    },
    {
      text: '’tis the stiffest iron, baked to hardness in the fire, that thou shalt oftenest see snapped and shivered;',
      who: 'Creon', where: 'the second episode', lead: 'Creon warns Antigone what happens to proud and stubborn people:', theme: 'Pride and stubbornness',
      reading: 'Creon says the most rigid people break first, so his warning is ironic, since it comes true of him.',
      misreadings: [
        'Creon is describing the weapons of his soldiers, and he orders the blacksmith to make them harder.',
        'Creon admires Antigone’s strength, and he compares her to iron because he wants her to be his heir.',
        'Creon means that he will bend his own law, since he knows that a hard ruler soon loses his power.',
      ],
    },
    {
      text: 'Now verily I am no man, she is the man, if this victory shall rest with her, and bring no penalty.',
      who: 'Creon', where: 'the second episode', lead: 'Creon decides what to do with Antigone:', theme: 'Men and women',
      reading: 'Creon fears that being defied by a woman would unman him, so his pride as a man hardens his decision.',
      misreadings: [
        'Creon admits that Antigone is right, and he decides to give her the victory and set her free.',
        'Creon is confused about who buried Polyneices, so he asks whether a man did it instead of Antigone.',
        'Creon is praising Antigone’s courage, and he says that she would make a better soldier than his men.',
      ],
    },
    {
      text: '’Tis not my nature to join in hating, but in loving.',
      who: 'Antigone', where: 'the second episode', lead: 'Creon insists that an enemy is never a friend, even in death:', theme: 'Family and loyalty',
      reading: 'Antigone answers Creon’s politics of enemies with love for her family, so she will not hate either brother.',
      misreadings: [
        'Antigone admits that she hates Creon, and she says that she has never loved anyone in her family.',
        'Antigone is talking about her love for Haemon, and she asks Creon to let her marry him at once.',
        'Antigone agrees that Polyneices was an enemy, but she says that she buried him only out of pity.',
      ],
    },
    {
      text: 'While I live, no woman shall rule me.',
      who: 'Creon', where: 'the second episode', lead: 'Creon sends Antigone to join her dead family:', theme: 'Men and women',
      reading: 'Creon sees Antigone’s defiance as a woman challenging a man’s rule, so he will not give way to her.',
      misreadings: [
        'Creon is afraid of his wife Eurydice, and he promises the chorus that he will stand up to her.',
        'Creon means that Thebes has never had a queen, so Antigone cannot inherit the throne after him.',
        'Creon is joking with the elders, and he does not really mind whether Antigone obeys him or not.',
      ],
    },
    {
      text: 'No, whomsoever the city may appoint, that man must be obeyed, in little things and great, in just things and unjust;',
      who: 'Creon', where: 'the third episode', lead: 'Creon explains to his son why Antigone must die:', theme: 'Power and authority',
      reading: 'Creon demands obedience to the ruler even when he is unjust, so he puts order above right and wrong.',
      misreadings: [
        'Creon says that people should obey a ruler only when he is just, so Antigone was right to disobey.',
        'Creon is telling Haemon that the city will choose the next king, so Haemon should not expect the throne.',
        'Creon means that only great matters need the king’s approval, so the burial was too small to matter.',
      ],
    },
    {
      text: 'That is no city which belongs to one man.',
      who: 'Haemon', where: 'the third episode', lead: 'Creon asks whether he must rule by anyone’s judgement but his own:', theme: 'Power and authority',
      reading: 'Haemon argues that a city belongs to all its people, so a ruler who listens to no one is a tyrant.',
      misreadings: [
        'Haemon agrees that Thebes belongs to Creon alone, and he promises to obey every one of his orders.',
        'Haemon is complaining that Thebes is too small, and he wants his father to win a larger city in war.',
        'Haemon means that he wants to rule the city himself, so he asks his father to step down at once.',
      ],
    },
    {
      text: 'Thou wouldst make a good monarch of a desert.',
      who: 'Haemon', where: 'the third episode', lead: 'Creon says that the city is held to be the ruler’s:', theme: 'Power and authority',
      reading: 'Haemon mocks his father, since a king who ignores his people would rule best where there are no people.',
      misreadings: [
        'Haemon is praising his father’s strength, and he says that Creon could rule anywhere, even in a desert.',
        'Haemon wants his father to leave Thebes and found a new city in the empty lands beyond the mountains.',
        'Haemon is warning his father that a drought is coming, so the fields of Thebes will turn into desert.',
      ],
    },
    {
      text: 'Seest thou, beside the wintry torrent’s course, how the trees that yield to it save every twig, while the stiff-necked perish root and branch?',
      who: 'Haemon', where: 'the third episode', lead: 'Haemon begs his father to change his mind:', theme: 'Pride and stubbornness',
      reading: 'Haemon says that a wise man bends like a tree in a flood, so Creon’s stubbornness will destroy him.',
      misreadings: [
        'Haemon is describing a storm that has damaged the trees, and he asks his father to send men to clear them.',
        'Haemon admires the strong trees that never bend, and he tells his father to stand firm against Antigone.',
        'Haemon means that Antigone is like a weak tree, so she will break if Creon punishes her too harshly.',
      ],
    },
    {
      text: 'when by piety I have earned the name of impious?',
      who: 'Antigone', where: 'the fourth episode', lead: 'As she is led to the tomb, Antigone asks why she should still trust the gods:', theme: 'Law and conscience',
      reading: 'Antigone is punished as a criminal for doing her religious duty, so her honour has been turned upside down.',
      misreadings: [
        'Antigone admits that she has offended the gods, and she accepts that her punishment is fair.',
        'Antigone is complaining that the priests have called her names, so she asks Creon to punish them.',
        'Antigone means that she never believed in the gods, so she does not care what they think of her.',
      ],
    },
    {
      text: 'Mark that now, once more, thou standest on fate’s fine edge.',
      who: 'Teiresias', where: 'the fifth episode', lead: 'The prophet begins his warning to Creon:', theme: 'Fate and the gods',
      reading: 'Teiresias warns that Creon’s next choice will decide his fate, so disaster can still be avoided, but only just.',
      misreadings: [
        'Teiresias is telling Creon that he has nearly fallen off a cliff, so he should be careful on the mountain.',
        'Teiresias means that Creon’s fate is already sealed, so nothing the king does now can change it.',
        'Teiresias is praising Creon for his wise decisions, and he says that the gods are pleased with him.',
      ],
    },
    {
      text: 'Nay, allow the claim of the dead; stab not the fallen; what prowess is it to slay the slain anew?',
      who: 'Teiresias', where: 'the fifth episode', lead: 'Teiresias urges Creon to let Polyneices be buried:', theme: 'Law and conscience',
      reading: 'Teiresias says the dead have a right to burial, so punishing a corpse is cruel and pointless.',
      misreadings: [
        'Teiresias is telling Creon to punish the soldiers who killed Polyneices in the battle for the city.',
        'Teiresias means that the dead have no rights at all, so Creon may treat the body however he likes.',
        'Teiresias is asking Creon to give him the body, so that he can read the future from its wounds.',
      ],
    },
    {
      text: 'We must not wage a vain war with destiny.',
      who: 'Creon', where: 'the fifth episode', lead: 'After the prophet’s warning, Creon gives way:', theme: 'Fate and the gods',
      reading: 'Creon at last accepts that he cannot fight the gods, but his change of heart comes too late to save Antigone.',
      misreadings: [
        'Creon is planning a new war against Argos, and he tells the chorus that destiny is on his side.',
        'Creon means that he will keep fighting for his law, whatever the prophet says about the gods.',
        'Creon is blaming destiny for the war between the brothers, so he refuses to change his decree.',
      ],
    },
    {
      text: 'Woe for the sins of a darkened soul, stubborn sins, fraught with death!',
      who: 'Creon', where: 'the exodos', lead: 'Creon returns carrying the body of his son:', theme: 'Pride and stubbornness',
      reading: 'Creon finally recognises that his stubbornness caused the deaths, which is the moment of his tragic recognition.',
      misreadings: [
        'Creon is blaming Antigone’s stubbornness for Haemon’s death, so he still believes that he was right.',
        'Creon is describing the sins of Polyneices, who attacked the city and caused the war between the brothers.',
        'Creon is praying for Haemon’s soul, and he says that his son died because of his own sins.',
      ],
    },
    {
      text: 'Pray thou no more; for mortals have no escape from destined woe.',
      who: 'the Chorus', where: 'the exodos', lead: 'Creon prays for death to come quickly:', theme: 'Fate and the gods',
      reading: 'The chorus tells Creon that humans cannot escape the suffering fate brings, so he must live with what he has done.',
      misreadings: [
        'The chorus is telling Creon to pray harder, since the gods will forgive him if he prays every day.',
        'The chorus means that Creon will soon escape his grief, since his suffering is nearly over.',
        'The chorus is criticising the priests of Thebes, and it says that their prayers have never worked.',
      ],
    },
    {
      text: 'Great words of prideful men are ever punished with great blows, and, in old age, teach the chastened to be wise.',
      who: 'the Chorus', where: 'the exodos', lead: 'The leader of the chorus speaks the last lines of the play:', theme: 'Pride and stubbornness',
      reading: 'The play ends with its moral that pride is punished, so Creon learns wisdom only through suffering.',
      misreadings: [
        'The chorus is praising Creon’s great speeches, and it says that old men are always the wisest rulers.',
        'The chorus means that the gods punish people who speak too loudly, so citizens should whisper in public.',
        'The chorus is warning young people to respect their elders, since old age always brings good luck.',
      ],
    },
  ],
  context: [
    {
      ask: 'Why are both of Antigone’s brothers dead when the play begins?',
      right: 'They fought on opposite sides in a war for the throne of Thebes and killed each other in one battle',
      wrong: ['They were killed by Creon, who wanted the throne of Thebes for himself and his son Haemon', 'They died of a plague that the gods sent to Thebes as a punishment for the crimes of Oedipus', 'They were lost at sea on a voyage to Argos, so their bodies were never found or brought home'],
      sol: 'After Oedipus fell, Eteocles kept the throne, and Polyneices led an army from Argos against Thebes. The brothers killed each other, so Creon became king.',
    },
    {
      ask: 'Why did burying the dead matter so much to the ancient Greeks?',
      right: 'They believed burial rites were a sacred duty to the gods and the family, and the unburied could not rest',
      wrong: ['They believed burial kept diseases away, so it was a matter of health and not of religion at all', 'They buried only kings and heroes, so burying an ordinary soldier was a sign of great disrespect', 'They believed the dead came back to life if buried, so burial was a way to bring someone home'],
      sol: 'Even a handful of dust sprinkled with prayers counted as burial. Leaving a body to the dogs and birds was an offence against the gods below.',
    },
    {
      ask: 'What is the role of the **chorus** in *Antigone*?',
      right: 'A group of Theban elders who sing odes between the scenes, comment on the action and advise the king',
      wrong: ['A group of soldiers who guard the body of Polyneices and fight in the battle at the end of the play', 'A single narrator who tells the audience the whole story before the actors appear on the stage', 'A group of musicians who play quietly in the background while the actors speak their lines'],
      sol: 'The chorus speaks for the city. Its odes, such as “Wonders are many, and none is more wonderful than man”, reflect on what has happened.',
    },
    {
      ask: 'Why do many readers see **Creon** as the play’s tragic hero?',
      right: 'He is a ruler with good aims who falls through his pride, and he recognises his error only when it is too late',
      wrong: ['He is a cruel villain from start to finish, and the audience is glad to see him lose his family', 'He dies at the end of the play, and in Greek drama only the character who dies can be the hero', 'He wins the argument with Antigone, so the play shows that a strong ruler is always in the right'],
      sol: 'Creon wants order for Thebes, but his stubborn pride (hubris) makes him deaf to Haemon and Teiresias. He loses his son and wife and admits his guilt.',
    },
    {
      ask: 'Why are the deaths of Antigone, Haemon and Eurydice **reported** rather than shown on stage?',
      right: 'Greek tragedy kept violence offstage, so a messenger describes it and the audience imagines it',
      wrong: ['The actors refused to perform death scenes, since they believed it would bring them bad luck', 'The play was too long, so Sophocles cut the death scenes to finish before the sun went down', 'The audience had already seen the deaths in an earlier play, so there was no need to show them again'],
      sol: 'In Greek tragedy, violent deaths happen offstage. The messenger’s speech makes the audience picture the tomb, and the bodies are then brought out.',
    },
    {
      ask: 'Where and how was *Antigone* first performed?',
      right: 'In Athens in the fifth century BC, at a festival of drama held in honour of the god Dionysus',
      wrong: ['In Rome in the first century AD, as entertainment between the races at the city’s chariot track', 'In a small private theatre in Thebes, for the royal family of the city where the play is set', 'In London in the sixteenth century, as a new play written in Greek for Queen Elizabeth’s court'],
      sol: 'Athenian tragedies were performed in an open-air theatre at the festival of Dionysus, by male actors in masks, with a chorus that sang and danced.',
    },
    {
      ask: 'What is **hubris**, and who shows it in *Antigone*?',
      right: 'Excessive pride that defies the gods, shown by Creon when he refuses to listen to anyone',
      wrong: ['A kind of Greek song that the chorus sings, shown when the elders praise the god Dionysus', 'A feeling of pity for the dead, shown by Ismene when she asks to share her sister’s fate', 'A sudden change of luck, shown by the guard when he is set free after catching Antigone'],
      sol: 'Hubris is the pride that sets a person against the gods. Creon’s refusal to bury Polyneices and his deafness to advice bring the gods’ punishment.',
    },
  ],
};
