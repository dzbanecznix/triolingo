const Gender = {
  N: 0, M: 1, F: 2
}

const Case = {
  NOMINATIVE: 0, ACCUSATIVE: 1, DATIVE: 2, GENITIVE: 3
}

const Plurality = {
  SINGULAR: 0, PLURAL: 1, DUAL: 2
}

const Article = {
  NONE: 0, DEFINITE: 1, INDEFINITE: 2
}

const Tense = {
  PRESENT: 0, PAST: 1, PAST_LITERARY: 2, PERFECT: 3, FUTURE: 4
}

const Person = {
  // singular, plural, dual
  S1: 0, S2: 1, S3: 2, 
  P1: 3, P2: 4, P3: 5, 
  D1: 6, D2: 7, D3: 8 
}


// attributes are properties of a word that can't be modified
class NounAttributes {
  constructor(){
    this.gender = Gender.N;
  }
}

// form is a set of variables used to conjugate a noun
class NounForm {
  constructor(){
    this.case = Case.NOMINATIVE;
    this.plurality = Plurality.SINGULAR;
    this.article = Article.NONE;
  }
}

class NounForm {
  constructor(){
    this.case = Case.NOMINATIVE;
    this.plurality = Plurality.SINGULAR;
    this.article = Article.NONE;
    this.gender = Gender.M;
  }
}

class VerbForm {
  constructor(){
    this.tense = Tense.PRESENT;
    this.person = Person.S3;
  }
}

// is this really needed tho?
class NounInfo {
  constructor(bareNoun, attributes, form){
    this.bareNoun = bareNoun;
    this.attributes = attributes;
    this.form = form;
  }
}
