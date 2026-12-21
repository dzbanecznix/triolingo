// import * from "./grammar.js";

// BiLingual String
class BLS {
  constructor(a, b){
    this.a = a;
    this.b = b;
  }

  addR(bls){
    this.a += bls.a; 
    this.b += bls.b; 
  }

  addL(bls){
    this.a = bls.a + this.a; 
    this.b = bls.b + this.b; 
  }

  static empty(){
    return new BLS("", "");
  }

  static space(){
    return new BLS(" "," ");
  }

  split(){
    let symbols = ["A", "N", "D", "x"];
    let words = [];
    let verb = BLS.empty();
    let firstWord = true;
    let token = ""
    this.a.split(" ").forEach(function(word) {
      if(firstWord){
        words.push(new BLS(word, ""));
        firstWord = false;
      } else if(symbols.includes(word)){
        words.push(new BLS(token, ""));
        words.push(new BLS(word, ""));
        token = "";
      } else {
        token += word + " ";
      }
    });
    let tokenCount = 0;
    firstWord = true;
    this.b.split(" ").forEach(function(word) {
      if(firstWord){
        words[tokenCount++].b = word;
        firstWord = false;
      } else if(symbols.includes(word)){
        words[tokenCount++].b = token;
        words[tokenCount++].b = word;
        token = "";
      } else {
        token += word + " ";
      }
    });
    return words;
  }
}

// Multi Language String
class MLS {
  //TODO
}

verbs = [new BLS("eat x", "essen A"), new BLS("like x", "mögen A")];
words = [new BLS("cat", "die Katze"), new BLS("dog", "der Hund")  ];

function generateBilingualText(language1, language2){
  // let text = BLS.empty();
  let core = BLS.empty();
  core.addR(verbs[Math.floor(Math.random() * verbs.length)]);
  let out = BLS.empty();
  out.addR(words[Math.floor(Math.random() * words.length)]);
  out.addR(BLS.space());
  let verbToken = true;
  let slotToken = false;
  core.split().forEach(function(token) {
    if(verbToken){
      out.a += language1.conjugateVerb(token.a);
      out.b += language2.conjugateVerb(token.b);
      out.addR(BLS.space());
      verbToken = false;
    } else if (slotToken){
      out.addR(words[Math.floor(Math.random() * words.length)]);
      out.addR(BLS.space());
      slotToken = false;
    } else {
      out.addR(token);
      slotToken = true;
    }
  });
  // text.addR(new BLS(language1.getBareNoun(word.a), language2.getBareNoun(word.b)));
  return out; 
}

t = generateBilingualText(English, German);
document.getElementById("toTranslate").textContent = t.a + " | " + t.b;
