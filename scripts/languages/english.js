class English extends Language {
  static getBareNoun(noun) {
    return noun;
  }

  static getNounAttributes(noun) {
    return new NounAttributes();
  }

  static conjugateNoun(noun, nounForm){ 
    return noun;
  }

  static conjugateVerb(verb, verbForm){ 
    switch(verb){
      case "eat":
        return "eats";
      case "like":
        return "likes";
      default:
        return "(sth)";
    }
  }
}
