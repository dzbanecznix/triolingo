class German extends Language {
  static getBareNoun(noun) {
    return noun.slice(4);
  }

  static getNounAttributes(noun) {
    properties = new NounAttributes();
    switch(noun.charAt(2)){
      case "s":
        properties.gender = Gender.N;
        break;
      case "r":
        properties.gender = Gender.M;
        break;
      case "e":
        properties.gender = Gender.F;
        break;
    }
    return properties;
  }

  static conjugateNoun(noun, nounForm){ 
    return noun;
  }

  static conjugateVerb(verb, verbForm){ 
    switch(verb){
      case "essen":
        return "isst";
      case "mögen":
        return "mag";
      default:
        return "(etwas)";
    }
  }
}
