import { describe, expect, it } from 'vitest';
import { normalise, speechText, wer } from './words.ts';

describe('normalise', () => {
  it('reads numbers in words and digits the same way', () => {
    expect(normalise('Theta is thirty-two degrees, and the side is fifteen centimetres.')).toEqual(normalise('Theta is 32 degrees, and the side is 15 centimeters.'));
    expect(normalise('about nine point four cm')).toEqual(['about', '9.4', 'centimetres']);
    expect(normalise('It is 1,200 metres.')).toEqual(['it', 'is', '1200', 'metres']);
    expect(normalise('one hundred')).toEqual(['100']);
    expect(normalise('The cord bisects the cords.')).toEqual(normalise('The chord bisects the chords.'));
    expect(normalise('three quarters, or five twelfths')).toEqual(normalise('3/4, or 5/12'));
    expect(normalise('eight over six')).toEqual(normalise('8/6'));
  });

  it('allows for homophones and spelled-out side names', () => {
    expect(normalise('the sine ratio')).toEqual(normalise('the sign ratio'));
    expect(normalise('In triangle A B C, A C is eight.')).toEqual(normalise('In triangle ABC, AC is 8.'));
    expect(normalise('multiply by x, then')).toEqual(['multiply', 'by', 'x', 'then']);
    expect(normalise('x one equals sixty, and d two')).toEqual(normalise('X1 equals 60, and d2'));
    expect(normalise('Remember SOH CAH TOA. SOH: sine.')).toEqual(normalise('Remember so-katoa. So, sign.'));
  });
});

describe('speechText', () => {
  it('says a lone capital A as the letter, unless it is the article starting a sentence', () => {
    expect(speechText('So tan A equals six over eight, and angle A is acute.')).toBe('So tan Eh equals six over eight, and angle Eh is acute.');
    expect(speechText('In triangle A B C, A C is eight.')).toBe('In triangle Eh B C, Eh C is eight.');
    expect(speechText('A ramp rises. A six metre ladder. A C is eight.')).toBe('A ramp rises. A six metre ladder. Eh C is eight.');
    expect(speechText('The answer is A.')).toBe('The answer is Eh.');
    expect(speechText('A cat and a dog, Ann and AB.')).toBe('A cat and a dog, Ann and AB.');
  });

  it('says SOH CAH TOA as words, not letters', () => {
    expect(speechText('Remember them with SOH CAH TOA.')).toBe('Remember them with soh-cah-toa.');
    expect(speechText('SOH: sine. CAH: cosine. TOA: tangent.')).toBe('Soh: sine. Cah: cosine. Toa: tangent.');
  });

  it('says a lone letter with ’s as the letter’s name', () => {
    expect(speechText('Route A’s times are close. Route B’s times swing.')).toBe('Route Eh’s times are close. Route Bee’s times swing.');
    expect(speechText('A report answers the five Ws: who, what and why.')).toBe('A report answers the five double-yous: who, what and why.');
    expect(speechText("Store C's total, and Store D’s.")).toBe("Store See's total, and Store Dee’s.");
    expect(speechText('AB’s length, Ann’s bike, and B C.')).toBe('AB’s length, Ann’s bike, and B C.');
  });

  it('respells words the voice says wrongly, and splits sizes written with hyphens', () => {
    expect(speechText('Paid biweekly, Mei gets 26 cheques. Biweekly pay.')).toBe('Paid bi-weekly, Mei gets 26 cheques. Bi-weekly pay.');
    expect(speechText('Deci means one tenth, and decimal is a word.')).toBe('Dessy means one tenth, and decimal is a word.');
    expect(speechText('The break-even point. Break-even prices.')).toBe('The break even point. Break even prices.');
    expect(speechText('The GST is 5%. Add GST and HST, not GSTR.')).toBe('The G S T is 5%. Add G S T and H S T, not GSTR.');
    expect(speechText('Cosecant x is one over sine x, and cosecants repeat.')).toBe('Co-secant x is one over sine x, and co-secants repeat.');
    expect(speechText("Aisha paints for three hours; Aisha's rate is one third.")).toBe("Ayesha paints for three hours; Ayesha's rate is one third.");
    expect(speechText("Swap Ava and Kwame; Kwame's job changes.")).toBe("Swap Ava and Kwahmay; Kwahmay's job changes.");
    expect(speechText('Jun jumps farther than Junaid in June.')).toBe('Joon jumps farther than Junaid in June.');
    expect(speechText('Amedeo Avogadro was an Italian scientist.')).toBe('Ama-day-o Avogadro was an Italian scientist.');
    expect(speechText("Tybalt fights; Wei reads Teasdale, Montresor's story and a Petrarchan sonnet.")).toBe("Tibbalt fights; Way reads Teez-dale, Mon-treh-zor's story and a Pet-trark-an sonnet.");
    expect(speechText('“Désirée’s Baby”; the volta, and Volta.')).toBe('“Dezzi-ray’s Baby”; the vole-ta, and Vole-ta.');
    expect(speechText('Hamartia: Birnam Wood comes to Dunsinane, and his hamartia shows.')).toBe('Ha-mar-tee-a: Birnam Wood comes to Dun-sin-ain, and his ha-mar-tee-a shows.');
    expect(speechText('Countee Cullen, not the county.')).toBe('Countay Cullen, not the county.');
    expect(speechText('Diegetic sound and non-diegetic music.')).toBe('Dye-a-jettic sound and non-dye-a-jettic music.');
    expect(speechText("Laertes and Fortinbras; his quietus. Toulmin's model; Horatian satire.")).toBe("Lay-air-teez and Fortin-brass; his kwy-ee-tus. Tool-min's model; Horayshan satire.");
    expect(speechText('Tomás said, “It’s far too cold.”')).toBe('Tomahss said, “It’s far too cold.”');
    expect(speechText("Fleance escapes; Fleance's father dies.")).toBe("Flee-ance escapes; Flee-ance's father dies.");
    expect(speechText("Michelson's mirror turned as Albert Michelson watched.")).toBe("Mikelson's mirror turned as Albert Mikelson watched.");
    expect(speechText('Antigone’s sister Ismene; Haemon, Teiresias and Eurydice; Eteocles, Polyneices and Oedipus; Jean Anouilh.')).toBe('Ann-tig-uh-nee’s sister Iss-mee-nee; Hee-mon, Ty-ree-see-us and Yoo-rid-iss-ee; Eh-tee-oh-kleez, Polly-nye-seez and Ee-dih-pus; Jean Ah-noo-ee.');
    expect(speechText('Synecdoche and litotes; Litotes and synecdoche.')).toBe('Sin-eck-duh-kee and lie-toe-teez; Lie-toe-teez and sin-eck-duh-kee.');
    expect(speechText('Owen uses pararhyme. Pararhymes echo.')).toBe('Owen uses para-rhyme. Para-rhymes echo.');
    expect(speechText('Octa eight, nona nine, and deca ten. Sodium carbonate decahydrate.')).toBe('Octa eight, nona nine, and decka ten. Sodium carbonate deckahydrate.');
    expect(speechText('Dye-chlorine heptaoxide. The pipetted acid.')).toBe('Dye-chlorine hepta-oxide. The pih-petted acid.');
    expect(speechText('Electronegativity rises; their electronegativities differ. Svante Arrhenius.')).toBe('Electro-negativity rises; their electro-negativities differ. Svahntay Arrhenius.');
    expect(speechText('Le Chatelier’s principle, as Le Châtelier said.')).toBe('Luh Shah-tell-yay’s principle, as Luh Shah-tell-yay said.');
    expect(speechText('Ethene, chloro-ethene and propene; propyne; a ketone; cycloalkanes; methoxymethane.')).toBe('Eth-een, chloro-eth-een and pro-peen; pro-pine; a kee-tone; cyclo-alkanes; methoxy-methane.');
    // Names that only contain them keep their sound.
    expect(speechText('Ethane, propane, polypropene and ethoxy groups.')).toBe('Ethane, propane, polypropene and ethoxy groups.');
    // Words that only start with deca keep their sound.
    expect(speechText('Decanting, decays and tetraphosphorus decaoxide.')).toBe('Decanting, decays and tetraphosphorus decaoxide.');
    expect(speechText('EI: 0.02 times 960. CPP, EI and tax, not EIS.')).toBe('E I: 0.02 times 960. CPP, E I and tax, not EIS.');
    expect(speechText('An eight-by-twelve print and a two-by-four.')).toBe('An eight by twelve print and a two by four.');
    expect(speechText('It bisects the chord. Bisect it with the perpendicular bisector.')).toBe('It bi-sects the chord. Bi-sect it with the perpendicular bi-sector.');
    expect(speechText('Both lengths together. Lengths add, and one length stays.')).toBe('Both lenkths together. Lenkths add, and one length stays.');
    expect(speechText('Eighty-one and eighty-two, but twenty-one and eighty.')).toBe('Eighty one and eighty two, but twenty-one and eighty.');
    expect(speechText('Two x-tiles, one x-tile and three unit tiles.')).toBe('Two x tiles, one x tile and three unit tiles.');
    expect(speechText('Lead two nitrate gives lead two iodide; 0.0021 g of lead, such as lead or nitrate, tin and lead.')).toBe(
      'Led two nitrate gives led two iodide; 0.0021 g of led, such as led or nitrate, tin and led.',
    );
    expect(speechText('These steps lead to the answer, trails lead directly there, and a big lead.')).toBe('These steps lead to the answer, trails lead directly there, and a big lead.');
  });
});

describe('wer', () => {
  it('counts word edits against the length of what was meant', () => {
    expect(wer(['a', 'b', 'c', 'd'], ['a', 'b', 'c', 'd'])).toBe(0);
    expect(wer(['a', 'b', 'c', 'd'], ['a', 'x', 'c'])).toBe(0.5);
    expect(wer([], ['a'])).toBe(0);
  });
});
