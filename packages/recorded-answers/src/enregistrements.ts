import type { Porte } from './portes.js';

/**
 * THE RECORDINGS — the doors of Shop+ and Séra that Boutik+'s screen walks
 * stand in for, each with the forms its real door gave in its producer's own
 * workerd suites. The forms are written by the producer's record run
 * (`scripts/certifier-reponses.mjs --enregistrer` in shop-plus and sera),
 * never by hand. A door with no form refuses every stand-in answer.
 */
export const ENREGISTREMENTS: readonly Porte[] = [
  {
    "producteur": "shop-plus",
    "methode": "GET",
    "chemin": "/checkout/dispatch",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "next": {
              "t": "string"
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "orders": {
              "t": "liste",
              "de": [
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "null"
                    },
                    "contactMasque": {
                      "t": "boolean"
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "null"
                    },
                    "contactMasque": {
                      "t": "boolean"
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "fait"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "refunded"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "null"
                    },
                    "contactMasque": {
                      "t": "boolean"
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "fait"
                        }
                      }
                    },
                    "signalement": {
                      "t": "objet",
                      "cles": {
                        "orderId": {
                          "t": "string"
                        },
                        "reason": {
                          "t": "mot",
                          "v": "change_of_mind"
                        }
                      }
                    },
                    "state": {
                      "t": "mot",
                      "v": "refunded"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "null"
                    },
                    "contactMasque": {
                      "t": "boolean"
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "rien"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "null"
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "null"
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_pending"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "audioRef": {
                          "t": "string"
                        },
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "audioRef": {
                          "t": "string"
                        },
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_pending"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "pin": {
                          "t": "objet",
                          "cles": {
                            "accuracy": {
                              "t": "number"
                            },
                            "lat": {
                              "t": "number"
                            },
                            "lng": {
                              "t": "number"
                            }
                          }
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "pin": {
                          "t": "objet",
                          "cles": {
                            "accuracy": {
                              "t": "number"
                            },
                            "lat": {
                              "t": "number"
                            },
                            "lng": {
                              "t": "number"
                            }
                          }
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_pending"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "pin": {
                          "t": "objet",
                          "cles": {
                            "accuracy": {
                              "t": "number"
                            },
                            "lat": {
                              "t": "number"
                            },
                            "lng": {
                              "t": "number"
                            }
                          }
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "en_cours"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "pin": {
                          "t": "objet",
                          "cles": {
                            "lat": {
                              "t": "number"
                            },
                            "lng": {
                              "t": "number"
                            }
                          }
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_pending"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_failed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_pending"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "objet",
                      "cles": {
                        "orderId": {
                          "t": "string"
                        },
                        "reason": {
                          "t": "mot",
                          "v": "change_of_mind"
                        }
                      }
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_pending"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "en_cours"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "en_cours"
                        }
                      }
                    },
                    "signalement": {
                      "t": "objet",
                      "cles": {
                        "orderId": {
                          "t": "string"
                        },
                        "reason": {
                          "t": "mot",
                          "v": "change_of_mind"
                        }
                      }
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "en_cours"
                        }
                      }
                    },
                    "signalement": {
                      "t": "objet",
                      "cles": {
                        "orderId": {
                          "t": "string"
                        },
                        "reason": {
                          "t": "mot",
                          "v": "honest_absence"
                        }
                      }
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "en_cours"
                        }
                      }
                    },
                    "signalement": {
                      "t": "objet",
                      "cles": {
                        "orderId": {
                          "t": "string"
                        },
                        "reason": {
                          "t": "mot",
                          "v": "insufficient_balance"
                        }
                      }
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "rien"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        }
                      }
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "audioRef": {
                          "t": "string"
                        },
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_pending"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        }
                      }
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        }
                      }
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_failed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        }
                      }
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "en_cours"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        }
                      }
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "en_cours"
                        }
                      }
                    },
                    "signalement": {
                      "t": "objet",
                      "cles": {
                        "orderId": {
                          "t": "string"
                        },
                        "reason": {
                          "t": "mot",
                          "v": "change_of_mind"
                        }
                      }
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        }
                      }
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "en_cours"
                        }
                      }
                    },
                    "signalement": {
                      "t": "objet",
                      "cles": {
                        "orderId": {
                          "t": "string"
                        },
                        "reason": {
                          "t": "mot",
                          "v": "insufficient_balance"
                        }
                      }
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        }
                      }
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "rien"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "null"
                    },
                    "contactMasque": {
                      "t": "boolean"
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "null"
                    },
                    "contactMasque": {
                      "t": "boolean"
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "en_cours"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_failed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "null"
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_failed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "null"
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_pending"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "null"
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "bloque"
                        },
                        "raison": {
                          "t": "mot",
                          "v": "refus_illisible"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "null"
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "bloque"
                        },
                        "raison": {
                          "t": "mot",
                          "v": "sans_confirmation"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_failed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "null"
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "en_cours"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_failed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "null"
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "fait"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "refunded"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "pin": {
                          "t": "objet",
                          "cles": {
                            "accuracy": {
                              "t": "number"
                            },
                            "lat": {
                              "t": "number"
                            },
                            "lng": {
                              "t": "number"
                            }
                          }
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "pin": {
                          "t": "objet",
                          "cles": {
                            "accuracy": {
                              "t": "number"
                            },
                            "lat": {
                              "t": "number"
                            },
                            "lng": {
                              "t": "number"
                            }
                          }
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "bloque"
                        },
                        "raison": {
                          "t": "mot",
                          "v": "sans_confirmation"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "pin": {
                          "t": "objet",
                          "cles": {
                            "accuracy": {
                              "t": "number"
                            },
                            "lat": {
                              "t": "number"
                            },
                            "lng": {
                              "t": "number"
                            }
                          }
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "bloque"
                        },
                        "raison": {
                          "t": "mot",
                          "v": "sans_confirmation"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_failed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "pin": {
                          "t": "objet",
                          "cles": {
                            "accuracy": {
                              "t": "number"
                            },
                            "lat": {
                              "t": "number"
                            },
                            "lng": {
                              "t": "number"
                            }
                          }
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "en_cours"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_failed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_failed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_pending"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "bloque"
                        },
                        "raison": {
                          "t": "mot",
                          "v": "sans_confirmation"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "rien"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        }
                      }
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        }
                      }
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_failed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        }
                      }
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_pending"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        }
                      }
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "bloque"
                        },
                        "raison": {
                          "t": "mot",
                          "v": "refus_du_prestataire"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        }
                      }
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "bloque"
                        },
                        "raison": {
                          "t": "mot",
                          "v": "sans_confirmation"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "refunded"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        }
                      }
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "fait"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "refunded"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        }
                      }
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "rien"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                }
              ]
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": true
            },
            "orders": {
              "t": "liste",
              "de": [
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "null"
                    },
                    "contactMasque": {
                      "t": "boolean"
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "null"
                    },
                    "contactMasque": {
                      "t": "boolean"
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "fait"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "refunded"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "null"
                    },
                    "contactMasque": {
                      "t": "boolean"
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "fait"
                        }
                      }
                    },
                    "signalement": {
                      "t": "objet",
                      "cles": {
                        "orderId": {
                          "t": "string"
                        },
                        "reason": {
                          "t": "mot",
                          "v": "change_of_mind"
                        }
                      }
                    },
                    "state": {
                      "t": "mot",
                      "v": "refunded"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "null"
                    },
                    "contactMasque": {
                      "t": "boolean"
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "rien"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "null"
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "null"
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_pending"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "audioRef": {
                          "t": "string"
                        },
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "audioRef": {
                          "t": "string"
                        },
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_pending"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "pin": {
                          "t": "objet",
                          "cles": {
                            "accuracy": {
                              "t": "number"
                            },
                            "lat": {
                              "t": "number"
                            },
                            "lng": {
                              "t": "number"
                            }
                          }
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "pin": {
                          "t": "objet",
                          "cles": {
                            "accuracy": {
                              "t": "number"
                            },
                            "lat": {
                              "t": "number"
                            },
                            "lng": {
                              "t": "number"
                            }
                          }
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_pending"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "pin": {
                          "t": "objet",
                          "cles": {
                            "accuracy": {
                              "t": "number"
                            },
                            "lat": {
                              "t": "number"
                            },
                            "lng": {
                              "t": "number"
                            }
                          }
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "en_cours"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "pin": {
                          "t": "objet",
                          "cles": {
                            "lat": {
                              "t": "number"
                            },
                            "lng": {
                              "t": "number"
                            }
                          }
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_pending"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_failed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_pending"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "objet",
                      "cles": {
                        "orderId": {
                          "t": "string"
                        },
                        "reason": {
                          "t": "mot",
                          "v": "change_of_mind"
                        }
                      }
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_pending"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "en_cours"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "en_cours"
                        }
                      }
                    },
                    "signalement": {
                      "t": "objet",
                      "cles": {
                        "orderId": {
                          "t": "string"
                        },
                        "reason": {
                          "t": "mot",
                          "v": "change_of_mind"
                        }
                      }
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "en_cours"
                        }
                      }
                    },
                    "signalement": {
                      "t": "objet",
                      "cles": {
                        "orderId": {
                          "t": "string"
                        },
                        "reason": {
                          "t": "mot",
                          "v": "honest_absence"
                        }
                      }
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "en_cours"
                        }
                      }
                    },
                    "signalement": {
                      "t": "objet",
                      "cles": {
                        "orderId": {
                          "t": "string"
                        },
                        "reason": {
                          "t": "mot",
                          "v": "insufficient_balance"
                        }
                      }
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "rien"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        }
                      }
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "audioRef": {
                          "t": "string"
                        },
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_pending"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        }
                      }
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        }
                      }
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_failed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        }
                      }
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "en_cours"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        }
                      }
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "en_cours"
                        }
                      }
                    },
                    "signalement": {
                      "t": "objet",
                      "cles": {
                        "orderId": {
                          "t": "string"
                        },
                        "reason": {
                          "t": "mot",
                          "v": "change_of_mind"
                        }
                      }
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        }
                      }
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "en_cours"
                        }
                      }
                    },
                    "signalement": {
                      "t": "objet",
                      "cles": {
                        "orderId": {
                          "t": "string"
                        },
                        "reason": {
                          "t": "mot",
                          "v": "insufficient_balance"
                        }
                      }
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "null"
                    },
                    "colis": {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        }
                      }
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "rien"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "null"
                    },
                    "contactMasque": {
                      "t": "boolean"
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "null"
                    },
                    "contactMasque": {
                      "t": "boolean"
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "en_cours"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_failed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "null"
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_failed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "null"
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_pending"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "null"
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "bloque"
                        },
                        "raison": {
                          "t": "mot",
                          "v": "refus_illisible"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "null"
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "bloque"
                        },
                        "raison": {
                          "t": "mot",
                          "v": "sans_confirmation"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_failed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "null"
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "en_cours"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_failed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "null"
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "fait"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "refunded"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "pin": {
                          "t": "objet",
                          "cles": {
                            "accuracy": {
                              "t": "number"
                            },
                            "lat": {
                              "t": "number"
                            },
                            "lng": {
                              "t": "number"
                            }
                          }
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "pin": {
                          "t": "objet",
                          "cles": {
                            "accuracy": {
                              "t": "number"
                            },
                            "lat": {
                              "t": "number"
                            },
                            "lng": {
                              "t": "number"
                            }
                          }
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "bloque"
                        },
                        "raison": {
                          "t": "mot",
                          "v": "sans_confirmation"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "pin": {
                          "t": "objet",
                          "cles": {
                            "accuracy": {
                              "t": "number"
                            },
                            "lat": {
                              "t": "number"
                            },
                            "lng": {
                              "t": "number"
                            }
                          }
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "bloque"
                        },
                        "raison": {
                          "t": "mot",
                          "v": "sans_confirmation"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_failed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "pin": {
                          "t": "objet",
                          "cles": {
                            "accuracy": {
                              "t": "number"
                            },
                            "lat": {
                              "t": "number"
                            },
                            "lng": {
                              "t": "number"
                            }
                          }
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "en_cours"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_failed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_failed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_pending"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "bloque"
                        },
                        "raison": {
                          "t": "mot",
                          "v": "sans_confirmation"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "null"
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "rien"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        }
                      }
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        }
                      }
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_failed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        }
                      }
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "null"
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "payment_pending"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        }
                      }
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "bloque"
                        },
                        "raison": {
                          "t": "mot",
                          "v": "refus_du_prestataire"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        }
                      }
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "bloque"
                        },
                        "raison": {
                          "t": "mot",
                          "v": "sans_confirmation"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "refunded"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        }
                      }
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "fait"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "refunded"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "aVerifier": {
                      "t": "objet",
                      "cles": {
                        "coupees": {
                          "t": "number"
                        },
                        "elements": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "classe": {
                                  "t": "string"
                                },
                                "le": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        }
                      }
                    },
                    "colis": {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        }
                      }
                    },
                    "contact": {
                      "t": "objet",
                      "cles": {
                        "phone": {
                          "t": "string"
                        },
                        "quartier": {
                          "t": "string"
                        },
                        "repere": {
                          "t": "string"
                        }
                      }
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "refusParAcheteuse": {
                      "t": "boolean"
                    },
                    "remboursement": {
                      "t": "objet",
                      "cles": {
                        "etat": {
                          "t": "mot",
                          "v": "rien"
                        }
                      }
                    },
                    "signalement": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                }
              ]
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "malformed"
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      },
      {
        "statut": 500,
        "corps": {
          "t": "string"
        }
      }
    ]
  },
  {
    "producteur": "shop-plus",
    "methode": "POST",
    "chemin": "/checkout/dispatch/:orderId/refusal",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "escalated": {
              "t": "boolean"
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "record": {
              "t": "objet",
              "cles": {
                "buyerRefusalCount": {
                  "t": "number"
                },
                "buyerRiskState": {
                  "t": "string"
                },
                "prepayOnlyUntil": {
                  "t": "string"
                },
                "reason": {
                  "t": "mot",
                  "v": "change_of_mind"
                },
                "requiredDeposit": {
                  "t": "number"
                },
                "state": {
                  "t": "mot",
                  "v": "allowed"
                }
              }
            },
            "rung": {
              "t": "mot",
              "v": "prepay_only_window"
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "escalated": {
              "t": "boolean"
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "record": {
              "t": "objet",
              "cles": {
                "buyerRefusalCount": {
                  "t": "number"
                },
                "buyerRiskState": {
                  "t": "string"
                },
                "prepayOnlyUntil": {
                  "t": "string"
                },
                "reason": {
                  "t": "mot",
                  "v": "insufficient_balance"
                },
                "requiredDeposit": {
                  "t": "number"
                },
                "state": {
                  "t": "mot",
                  "v": "allowed"
                }
              }
            },
            "rung": {
              "t": "mot",
              "v": "prepay_only_window"
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "escalated": {
              "t": "boolean"
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "record": {
              "t": "objet",
              "cles": {
                "buyerRefusalCount": {
                  "t": "number"
                },
                "buyerRiskState": {
                  "t": "string"
                },
                "reason": {
                  "t": "mot",
                  "v": "change_of_mind"
                },
                "requiredDeposit": {
                  "t": "number"
                },
                "state": {
                  "t": "mot",
                  "v": "allowed"
                }
              }
            },
            "replay": {
              "t": "boolean"
            },
            "rung": {
              "t": "mot",
              "v": "first_fault_recorded"
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "escalated": {
              "t": "boolean"
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "record": {
              "t": "objet",
              "cles": {
                "buyerRefusalCount": {
                  "t": "number"
                },
                "buyerRiskState": {
                  "t": "string"
                },
                "reason": {
                  "t": "mot",
                  "v": "change_of_mind"
                },
                "requiredDeposit": {
                  "t": "number"
                },
                "state": {
                  "t": "mot",
                  "v": "allowed"
                }
              }
            },
            "rung": {
              "t": "mot",
              "v": "first_fault_recorded"
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "escalated": {
              "t": "boolean"
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "record": {
              "t": "objet",
              "cles": {
                "buyerRefusalCount": {
                  "t": "number"
                },
                "buyerRiskState": {
                  "t": "string"
                },
                "reason": {
                  "t": "mot",
                  "v": "insufficient_balance"
                },
                "requiredDeposit": {
                  "t": "number"
                },
                "state": {
                  "t": "mot",
                  "v": "allowed"
                }
              }
            },
            "rung": {
              "t": "mot",
              "v": "first_fault_recorded"
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "field": {
              "t": "mot",
              "v": "phone"
            },
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "unknown_field"
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "field": {
              "t": "mot",
              "v": "reason"
            },
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "bad_field"
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      },
      {
        "statut": 404,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "raison": {
              "t": "mot",
              "v": "introuvable"
            }
          }
        }
      },
      {
        "statut": 404,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "not_found"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "orderId": {
              "t": "string"
            },
            "reason": {
              "t": "mot",
              "v": "already_recorded_for_package"
            },
            "recorded": {
              "t": "mot",
              "v": "change_of_mind"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "already_recorded"
            },
            "recorded": {
              "t": "mot",
              "v": "change_of_mind"
            }
          }
        }
      },
      {
        "statut": 422,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "no_contact_on_order"
            }
          }
        }
      },
      {
        "statut": 422,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "not_refused_by_buyer"
            }
          }
        }
      },
      {
        "statut": 503,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "ladder_unavailable"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "shop-plus",
    "methode": "GET",
    "chemin": "/checkout/dlq",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "acknowledged": {
              "t": "liste",
              "de": [
                {
                  "t": "objet",
                  "cles": {
                    "at": {
                      "t": "string"
                    },
                    "parkId": {
                      "t": "string"
                    },
                    "reason": {
                      "t": "mot",
                      "v": "not_json"
                    },
                    "sha256Hex": {
                      "t": "string"
                    }
                  }
                }
              ]
            },
            "acknowledgedClipped": {
              "t": "number"
            },
            "dropped": {
              "t": "number"
            },
            "entries": {
              "t": "liste",
              "de": [
                {
                  "t": "objet",
                  "cles": {
                    "bytes": {
                      "t": "number"
                    },
                    "original": {
                      "t": "string"
                    },
                    "originalSha256": {
                      "t": "string"
                    },
                    "parkId": {
                      "t": "string"
                    },
                    "parkedAt": {
                      "t": "string"
                    },
                    "reason": {
                      "t": "mot",
                      "v": "malformed_payload"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "bytes": {
                      "t": "number"
                    },
                    "original": {
                      "t": "string"
                    },
                    "originalSha256": {
                      "t": "string"
                    },
                    "parkId": {
                      "t": "string"
                    },
                    "parkedAt": {
                      "t": "string"
                    },
                    "reason": {
                      "t": "mot",
                      "v": "not_a_canonical_platform_event"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "bytes": {
                      "t": "number"
                    },
                    "original": {
                      "t": "string"
                    },
                    "originalSha256": {
                      "t": "string"
                    },
                    "parkId": {
                      "t": "string"
                    },
                    "parkedAt": {
                      "t": "string"
                    },
                    "reason": {
                      "t": "mot",
                      "v": "not_json"
                    }
                  }
                }
              ]
            },
            "events": {
              "t": "liste",
              "de": [
                {
                  "t": "objet",
                  "cles": {
                    "envelope": {
                      "t": "objet",
                      "cles": {
                        "actor": {
                          "t": "string"
                        },
                        "aggregateVersion": {
                          "t": "number"
                        },
                        "command_id": {
                          "t": "string"
                        },
                        "correlation_id": {
                          "t": "string"
                        },
                        "serverTime": {
                          "t": "string"
                        },
                        "version": {
                          "t": "string"
                        }
                      }
                    },
                    "name": {
                      "t": "string"
                    },
                    "payload": {
                      "t": "objet",
                      "cles": {
                        "original_bytes": {
                          "t": "number"
                        },
                        "original_sha256": {
                          "t": "string"
                        },
                        "park_id": {
                          "t": "string"
                        },
                        "reason": {
                          "t": "mot",
                          "v": "malformed_payload"
                        }
                      }
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "envelope": {
                      "t": "objet",
                      "cles": {
                        "actor": {
                          "t": "string"
                        },
                        "aggregateVersion": {
                          "t": "number"
                        },
                        "command_id": {
                          "t": "string"
                        },
                        "correlation_id": {
                          "t": "string"
                        },
                        "serverTime": {
                          "t": "string"
                        },
                        "version": {
                          "t": "string"
                        }
                      }
                    },
                    "name": {
                      "t": "string"
                    },
                    "payload": {
                      "t": "objet",
                      "cles": {
                        "original_bytes": {
                          "t": "number"
                        },
                        "original_sha256": {
                          "t": "string"
                        },
                        "park_id": {
                          "t": "string"
                        },
                        "reason": {
                          "t": "mot",
                          "v": "not_a_canonical_platform_event"
                        }
                      }
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "envelope": {
                      "t": "objet",
                      "cles": {
                        "actor": {
                          "t": "string"
                        },
                        "aggregateVersion": {
                          "t": "number"
                        },
                        "command_id": {
                          "t": "string"
                        },
                        "correlation_id": {
                          "t": "string"
                        },
                        "serverTime": {
                          "t": "string"
                        },
                        "version": {
                          "t": "string"
                        }
                      }
                    },
                    "name": {
                      "t": "string"
                    },
                    "payload": {
                      "t": "objet",
                      "cles": {
                        "original_bytes": {
                          "t": "number"
                        },
                        "original_sha256": {
                          "t": "string"
                        },
                        "park_id": {
                          "t": "string"
                        },
                        "reason": {
                          "t": "mot",
                          "v": "not_json"
                        }
                      }
                    }
                  }
                }
              ]
            },
            "held": {
              "t": "number"
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "oversize": {
              "t": "liste",
              "de": [
                {
                  "t": "objet",
                  "cles": {
                    "at": {
                      "t": "string"
                    },
                    "bytes": {
                      "t": "number"
                    },
                    "reason": {
                      "t": "mot",
                      "v": "not_json"
                    },
                    "sha256Hex": {
                      "t": "string"
                    }
                  }
                }
              ]
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "dropped": {
              "t": "number"
            },
            "held": {
              "t": "number"
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "oversize": {
              "t": "number"
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "shop-plus",
    "methode": "GET",
    "chemin": "/checkout/gains",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "gains": {
              "t": "liste",
              "de": [
                {
                  "t": "objet",
                  "cles": {
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "livree": {
                      "t": "boolean"
                    },
                    "obligations": {
                      "t": "liste",
                      "de": [
                        {
                          "t": "objet",
                          "cles": {
                            "amount": {
                              "t": "number"
                            },
                            "party": {
                              "t": "string"
                            },
                            "state": {
                              "t": "mot",
                              "v": "Eligible"
                            }
                          }
                        },
                        {
                          "t": "objet",
                          "cles": {
                            "amount": {
                              "t": "number"
                            },
                            "party": {
                              "t": "string"
                            },
                            "state": {
                              "t": "mot",
                              "v": "Held"
                            }
                          }
                        }
                      ]
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "split": {
                      "t": "objet",
                      "cles": {
                        "buyerTotal": {
                          "t": "number"
                        },
                        "deliveryFee": {
                          "t": "number"
                        },
                        "productSubtotal": {
                          "t": "number"
                        },
                        "resellerMarkup": {
                          "t": "number"
                        },
                        "resellerNet": {
                          "t": "number"
                        },
                        "resellerPlatformFee": {
                          "t": "number"
                        },
                        "sellerBasePrice": {
                          "t": "number"
                        },
                        "sellerFundedCommission": {
                          "t": "number"
                        },
                        "sellerNet": {
                          "t": "number"
                        },
                        "sellerPlatformFee": {
                          "t": "number"
                        }
                      }
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                }
              ]
            },
            "next": {
              "t": "string"
            },
            "ok": {
              "t": "mot",
              "v": true
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "gains": {
              "t": "liste",
              "de": [
                {
                  "t": "objet",
                  "cles": {
                    "createdAt": {
                      "t": "string"
                    },
                    "exists": {
                      "t": "boolean"
                    },
                    "livree": {
                      "t": "boolean"
                    },
                    "obligations": {
                      "t": "liste",
                      "de": [
                        {
                          "t": "objet",
                          "cles": {
                            "amount": {
                              "t": "number"
                            },
                            "party": {
                              "t": "string"
                            },
                            "state": {
                              "t": "mot",
                              "v": "Eligible"
                            }
                          }
                        },
                        {
                          "t": "objet",
                          "cles": {
                            "amount": {
                              "t": "number"
                            },
                            "party": {
                              "t": "string"
                            },
                            "state": {
                              "t": "mot",
                              "v": "Held"
                            }
                          }
                        }
                      ]
                    },
                    "ok": {
                      "t": "mot",
                      "v": true
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "productVersionId": {
                      "t": "string"
                    },
                    "split": {
                      "t": "objet",
                      "cles": {
                        "buyerTotal": {
                          "t": "number"
                        },
                        "deliveryFee": {
                          "t": "number"
                        },
                        "productSubtotal": {
                          "t": "number"
                        },
                        "resellerMarkup": {
                          "t": "number"
                        },
                        "resellerNet": {
                          "t": "number"
                        },
                        "resellerPlatformFee": {
                          "t": "number"
                        },
                        "sellerBasePrice": {
                          "t": "number"
                        },
                        "sellerFundedCommission": {
                          "t": "number"
                        },
                        "sellerNet": {
                          "t": "number"
                        },
                        "sellerPlatformFee": {
                          "t": "number"
                        }
                      }
                    },
                    "state": {
                      "t": "mot",
                      "v": "confirmed"
                    },
                    "zoneTo": {
                      "t": "string"
                    }
                  }
                }
              ]
            },
            "ok": {
              "t": "mot",
              "v": true
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "shop-plus",
    "methode": "GET",
    "chemin": "/reseller/suivi",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "lignes": {
              "t": "liste",
              "de": [
                {
                  "t": "objet",
                  "cles": {
                    "accountId": {
                      "t": "string"
                    },
                    "incomplet": {
                      "t": "boolean"
                    },
                    "misesDeCote": {
                      "t": "objet",
                      "cles": {
                        "n": {
                          "t": "number"
                        },
                        "netFcfa": {
                          "t": "number"
                        }
                      }
                    },
                    "name": {
                      "t": "string"
                    },
                    "netFcfa": {
                      "t": "number"
                    },
                    "state": {
                      "t": "mot",
                      "v": "active"
                    },
                    "ventes": {
                      "t": "number"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "accountId": {
                      "t": "string"
                    },
                    "incomplet": {
                      "t": "boolean"
                    },
                    "name": {
                      "t": "string"
                    },
                    "netFcfa": {
                      "t": "number"
                    },
                    "state": {
                      "t": "mot",
                      "v": "active"
                    },
                    "suite": {
                      "t": "boolean"
                    },
                    "ventes": {
                      "t": "number"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "accountId": {
                      "t": "string"
                    },
                    "incomplet": {
                      "t": "boolean"
                    },
                    "name": {
                      "t": "string"
                    },
                    "netFcfa": {
                      "t": "number"
                    },
                    "state": {
                      "t": "mot",
                      "v": "active"
                    },
                    "ventes": {
                      "t": "number"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "accountId": {
                      "t": "string"
                    },
                    "incomplet": {
                      "t": "boolean"
                    },
                    "name": {
                      "t": "string"
                    },
                    "netFcfa": {
                      "t": "number"
                    },
                    "state": {
                      "t": "mot",
                      "v": "paused"
                    },
                    "ventes": {
                      "t": "number"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "accountId": {
                      "t": "string"
                    },
                    "incomplet": {
                      "t": "boolean"
                    },
                    "name": {
                      "t": "string"
                    },
                    "netFcfa": {
                      "t": "number"
                    },
                    "state": {
                      "t": "mot",
                      "v": "pending_access"
                    },
                    "ventes": {
                      "t": "number"
                    }
                  }
                }
              ]
            },
            "next": {
              "t": "string"
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "total": {
              "t": "number"
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "lignes": {
              "t": "liste",
              "de": [
                {
                  "t": "objet",
                  "cles": {
                    "accountId": {
                      "t": "string"
                    },
                    "incomplet": {
                      "t": "boolean"
                    },
                    "misesDeCote": {
                      "t": "objet",
                      "cles": {
                        "n": {
                          "t": "number"
                        },
                        "netFcfa": {
                          "t": "number"
                        }
                      }
                    },
                    "name": {
                      "t": "string"
                    },
                    "netFcfa": {
                      "t": "number"
                    },
                    "state": {
                      "t": "mot",
                      "v": "active"
                    },
                    "ventes": {
                      "t": "number"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "accountId": {
                      "t": "string"
                    },
                    "incomplet": {
                      "t": "boolean"
                    },
                    "name": {
                      "t": "string"
                    },
                    "netFcfa": {
                      "t": "number"
                    },
                    "state": {
                      "t": "mot",
                      "v": "active"
                    },
                    "suite": {
                      "t": "boolean"
                    },
                    "ventes": {
                      "t": "number"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "accountId": {
                      "t": "string"
                    },
                    "incomplet": {
                      "t": "boolean"
                    },
                    "name": {
                      "t": "string"
                    },
                    "netFcfa": {
                      "t": "number"
                    },
                    "state": {
                      "t": "mot",
                      "v": "active"
                    },
                    "ventes": {
                      "t": "number"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "accountId": {
                      "t": "string"
                    },
                    "incomplet": {
                      "t": "boolean"
                    },
                    "name": {
                      "t": "string"
                    },
                    "netFcfa": {
                      "t": "number"
                    },
                    "state": {
                      "t": "mot",
                      "v": "paused"
                    },
                    "ventes": {
                      "t": "number"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "accountId": {
                      "t": "string"
                    },
                    "incomplet": {
                      "t": "boolean"
                    },
                    "name": {
                      "t": "string"
                    },
                    "netFcfa": {
                      "t": "number"
                    },
                    "state": {
                      "t": "mot",
                      "v": "pending_access"
                    },
                    "ventes": {
                      "t": "number"
                    }
                  }
                }
              ]
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "total": {
              "t": "number"
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "lignes": {
              "t": "liste",
              "de": [
                {
                  "t": "objet",
                  "cles": {
                    "accountId": {
                      "t": "string"
                    },
                    "incomplet": {
                      "t": "boolean"
                    },
                    "misesDeCote": {
                      "t": "objet",
                      "cles": {
                        "n": {
                          "t": "number"
                        },
                        "netFcfa": {
                          "t": "number"
                        }
                      }
                    },
                    "name": {
                      "t": "string"
                    },
                    "netFcfa": {
                      "t": "number"
                    },
                    "state": {
                      "t": "mot",
                      "v": "active"
                    },
                    "ventes": {
                      "t": "number"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "accountId": {
                      "t": "string"
                    },
                    "incomplet": {
                      "t": "boolean"
                    },
                    "name": {
                      "t": "string"
                    },
                    "netFcfa": {
                      "t": "number"
                    },
                    "state": {
                      "t": "mot",
                      "v": "active"
                    },
                    "suite": {
                      "t": "boolean"
                    },
                    "ventes": {
                      "t": "number"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "accountId": {
                      "t": "string"
                    },
                    "incomplet": {
                      "t": "boolean"
                    },
                    "name": {
                      "t": "string"
                    },
                    "netFcfa": {
                      "t": "number"
                    },
                    "state": {
                      "t": "mot",
                      "v": "active"
                    },
                    "ventes": {
                      "t": "number"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "accountId": {
                      "t": "string"
                    },
                    "incomplet": {
                      "t": "boolean"
                    },
                    "name": {
                      "t": "string"
                    },
                    "netFcfa": {
                      "t": "number"
                    },
                    "state": {
                      "t": "mot",
                      "v": "paused"
                    },
                    "ventes": {
                      "t": "number"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "accountId": {
                      "t": "string"
                    },
                    "incomplet": {
                      "t": "boolean"
                    },
                    "name": {
                      "t": "string"
                    },
                    "netFcfa": {
                      "t": "number"
                    },
                    "state": {
                      "t": "mot",
                      "v": "pending_access"
                    },
                    "ventes": {
                      "t": "number"
                    }
                  }
                }
              ]
            },
            "ok": {
              "t": "mot",
              "v": true
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "curseur_perdu"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "shop-plus",
    "methode": "GET",
    "chemin": "/reseller/accounts",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "accounts": {
              "t": "liste",
              "de": [
                {
                  "t": "objet",
                  "cles": {
                    "accessCodePending": {
                      "t": "boolean"
                    },
                    "accessCodeRevelable": {
                      "t": "boolean"
                    },
                    "accountId": {
                      "t": "string"
                    },
                    "categories": {
                      "t": "liste",
                      "de": [
                        {
                          "t": "string"
                        }
                      ]
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "email": {
                      "t": "string"
                    },
                    "name": {
                      "t": "string"
                    },
                    "phone": {
                      "t": "string"
                    },
                    "state": {
                      "t": "mot",
                      "v": "active"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "accessCodePending": {
                      "t": "boolean"
                    },
                    "accessCodeRevelable": {
                      "t": "boolean"
                    },
                    "accountId": {
                      "t": "string"
                    },
                    "categories": {
                      "t": "liste",
                      "de": [
                        {
                          "t": "string"
                        }
                      ]
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "email": {
                      "t": "string"
                    },
                    "name": {
                      "t": "string"
                    },
                    "phone": {
                      "t": "string"
                    },
                    "state": {
                      "t": "mot",
                      "v": "pending_access"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "accessCodePending": {
                      "t": "boolean"
                    },
                    "accessCodeRevelable": {
                      "t": "boolean"
                    },
                    "accountId": {
                      "t": "string"
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "email": {
                      "t": "string"
                    },
                    "name": {
                      "t": "string"
                    },
                    "phone": {
                      "t": "string"
                    },
                    "state": {
                      "t": "mot",
                      "v": "active"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "accessCodePending": {
                      "t": "boolean"
                    },
                    "accessCodeRevelable": {
                      "t": "boolean"
                    },
                    "accountId": {
                      "t": "string"
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "email": {
                      "t": "string"
                    },
                    "name": {
                      "t": "string"
                    },
                    "phone": {
                      "t": "string"
                    },
                    "state": {
                      "t": "mot",
                      "v": "paused"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "accessCodePending": {
                      "t": "boolean"
                    },
                    "accessCodeRevelable": {
                      "t": "boolean"
                    },
                    "accountId": {
                      "t": "string"
                    },
                    "createdAt": {
                      "t": "string"
                    },
                    "email": {
                      "t": "string"
                    },
                    "name": {
                      "t": "string"
                    },
                    "phone": {
                      "t": "string"
                    },
                    "state": {
                      "t": "mot",
                      "v": "pending_access"
                    }
                  }
                }
              ]
            },
            "ok": {
              "t": "mot",
              "v": true
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "shop-plus",
    "methode": "POST",
    "chemin": "/buyer/accounts/recovery-code",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "code": {
              "t": "string"
            },
            "expiresAt": {
              "t": "string"
            },
            "ok": {
              "t": "mot",
              "v": true
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "field": {
              "t": "mot",
              "v": "phone"
            },
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "bad_field"
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      },
      {
        "statut": 404,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "no_account"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "shop-plus",
    "methode": "POST",
    "chemin": "/reseller/accounts/access-code",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "accountId": {
              "t": "string"
            },
            "code": {
              "t": "string"
            },
            "ok": {
              "t": "mot",
              "v": true
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      },
      {
        "statut": 404,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "not_found"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "not_pending"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "shop-plus",
    "methode": "POST",
    "chemin": "/reseller/accounts/pause",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "accountId": {
              "t": "string"
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "state": {
              "t": "mot",
              "v": "paused"
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "wrong_state"
            },
            "state": {
              "t": "mot",
              "v": "pending_access"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "shop-plus",
    "methode": "POST",
    "chemin": "/checkout/dispatch/:orderId/resend-sera",
    "formes": [
      {
        "statut": 202,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": true
            },
            "status": {
              "t": "mot",
              "v": "queued"
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "field": {
              "t": "mot",
              "v": "phone"
            },
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "unknown_field"
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "malformed"
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      },
      {
        "statut": 404,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "not_found"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ending": {
              "t": "string"
            },
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "delivery_ended"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "already_pending"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "nothing_delivered"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "sera",
    "methode": "GET",
    "chemin": "/ops/board",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "board": {
              "t": "objet",
              "cles": {
                "aReprogrammer": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "reasonCode": {
                          "t": "string"
                        },
                        "recordedAt": {
                          "t": "string"
                        },
                        "retourSeul": {
                          "t": "boolean"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "reasonCode": {
                          "t": "string"
                        },
                        "recordedAt": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    }
                  ]
                },
                "assignments": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "ackDeadline": {
                          "t": "string"
                        },
                        "assignedAt": {
                          "t": "string"
                        },
                        "assignmentId": {
                          "t": "string"
                        },
                        "correlationId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "lease": {
                          "t": "objet",
                          "cles": {
                            "riderId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            },
                            "version": {
                              "t": "number"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "acknowledged"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "ackDeadline": {
                          "t": "string"
                        },
                        "assignedAt": {
                          "t": "string"
                        },
                        "assignmentId": {
                          "t": "string"
                        },
                        "correlationId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "lease": {
                          "t": "objet",
                          "cles": {
                            "riderId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            },
                            "version": {
                              "t": "number"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active_unacknowledged"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    }
                  ]
                },
                "codesBloques": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "depuis": {
                          "t": "string"
                        },
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        }
                      }
                    }
                  ]
                },
                "codesBloquesPartiel": {
                  "t": "boolean"
                },
                "colisEnCourse": {
                  "t": "dico",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        },
                        "reglement": {
                          "t": "dico",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        }
                      }
                    }
                  ]
                },
                "enDeuxiemePassage": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "passage": {
                          "t": "number"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    }
                  ]
                },
                "finDeService": {
                  "t": "dico",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "at": {
                          "t": "string"
                        },
                        "dispatcherAckId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "nextOwner": {
                          "t": "objet",
                          "cles": {
                            "kind": {
                              "t": "mot",
                              "v": "reassignment"
                            },
                            "ref": {
                              "t": "string"
                            }
                          }
                        },
                        "packageIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "at": {
                          "t": "string"
                        },
                        "dispatcherAckId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "nextOwner": {
                          "t": "objet",
                          "cles": {
                            "kind": {
                              "t": "mot",
                              "v": "return_to_hub_task"
                            },
                            "ref": {
                              "t": "string"
                            }
                          }
                        },
                        "packageIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        }
                      }
                    }
                  ]
                },
                "gardiensPartiel": {
                  "t": "boolean"
                },
                "manifestes": {
                  "t": "dico",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "null"
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "objet",
                          "cles": {
                            "assignmentId": {
                              "t": "string"
                            },
                            "kind": {
                              "t": "mot",
                              "v": "livraison"
                            },
                            "orderId": {
                              "t": "string"
                            },
                            "stopId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            }
                          }
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "objet",
                          "cles": {
                            "assignmentId": {
                              "t": "string"
                            },
                            "kind": {
                              "t": "mot",
                              "v": "ramassage"
                            },
                            "orderId": {
                              "t": "string"
                            },
                            "stopId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            }
                          }
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "objet",
                          "cles": {
                            "assignmentId": {
                              "t": "string"
                            },
                            "kind": {
                              "t": "mot",
                              "v": "retour"
                            },
                            "orderId": {
                              "t": "string"
                            },
                            "stopId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            }
                          }
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    }
                  ]
                },
                "queued": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "admittedAt": {
                          "t": "string"
                        },
                        "colis": {
                          "t": "objet",
                          "cles": {
                            "orderIds": {
                              "t": "liste",
                              "de": [
                                {
                                  "t": "string"
                                }
                              ]
                            }
                          }
                        },
                        "location": {
                          "t": "objet",
                          "cles": {
                            "directions": {
                              "t": "string"
                            },
                            "landmark": {
                              "t": "string"
                            },
                            "maskedRelay": {
                              "t": "string"
                            },
                            "zone": {
                              "t": "string"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "admittedAt": {
                          "t": "string"
                        },
                        "location": {
                          "t": "objet",
                          "cles": {
                            "directions": {
                              "t": "string"
                            },
                            "landmark": {
                              "t": "string"
                            },
                            "maskedRelay": {
                              "t": "string"
                            },
                            "pin": {
                              "t": "objet",
                              "cles": {
                                "lat": {
                                  "t": "number"
                                },
                                "lng": {
                                  "t": "number"
                                }
                              }
                            },
                            "zone": {
                              "t": "string"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "admittedAt": {
                          "t": "string"
                        },
                        "location": {
                          "t": "objet",
                          "cles": {
                            "directions": {
                              "t": "string"
                            },
                            "landmark": {
                              "t": "string"
                            },
                            "maskedRelay": {
                              "t": "string"
                            },
                            "zone": {
                              "t": "string"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    }
                  ]
                },
                "riders": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignable": {
                          "t": "boolean"
                        },
                        "certified": {
                          "t": "boolean"
                        },
                        "displayName": {
                          "t": "string"
                        },
                        "phoneAlias": {
                          "t": "string"
                        },
                        "privacyAck": {
                          "t": "objet",
                          "cles": {
                            "ackAt": {
                              "t": "string"
                            },
                            "noticeVersion": {
                              "t": "string"
                            }
                          }
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "shift": {
                          "t": "objet",
                          "cles": {
                            "confirmedBy": {
                              "t": "string"
                            },
                            "startedAt": {
                              "t": "string"
                            },
                            "status": {
                              "t": "mot",
                              "v": "on_shift"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "assignable": {
                          "t": "boolean"
                        },
                        "certified": {
                          "t": "boolean"
                        },
                        "displayName": {
                          "t": "string"
                        },
                        "phoneAlias": {
                          "t": "string"
                        },
                        "privacyAck": {
                          "t": "objet",
                          "cles": {
                            "ackAt": {
                              "t": "string"
                            },
                            "noticeVersion": {
                              "t": "string"
                            }
                          }
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "shift": {
                          "t": "objet",
                          "cles": {
                            "status": {
                              "t": "mot",
                              "v": "off_shift"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "assignable": {
                          "t": "boolean"
                        },
                        "certified": {
                          "t": "boolean"
                        },
                        "displayName": {
                          "t": "string"
                        },
                        "phoneAlias": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "shift": {
                          "t": "objet",
                          "cles": {
                            "status": {
                              "t": "mot",
                              "v": "off_shift"
                            }
                          }
                        }
                      }
                    }
                  ]
                }
              }
            },
            "ok": {
              "t": "mot",
              "v": true
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "board": {
              "t": "objet",
              "cles": {
                "aReprogrammer": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "reasonCode": {
                          "t": "string"
                        },
                        "recordedAt": {
                          "t": "string"
                        },
                        "retourSeul": {
                          "t": "boolean"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "reasonCode": {
                          "t": "string"
                        },
                        "recordedAt": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    }
                  ]
                },
                "assignments": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "ackDeadline": {
                          "t": "string"
                        },
                        "assignedAt": {
                          "t": "string"
                        },
                        "assignmentId": {
                          "t": "string"
                        },
                        "correlationId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "lease": {
                          "t": "objet",
                          "cles": {
                            "riderId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            },
                            "version": {
                              "t": "number"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "acknowledged"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "ackDeadline": {
                          "t": "string"
                        },
                        "assignedAt": {
                          "t": "string"
                        },
                        "assignmentId": {
                          "t": "string"
                        },
                        "correlationId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "lease": {
                          "t": "objet",
                          "cles": {
                            "riderId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            },
                            "version": {
                              "t": "number"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active_unacknowledged"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    }
                  ]
                },
                "codesBloques": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "depuis": {
                          "t": "string"
                        },
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        }
                      }
                    }
                  ]
                },
                "codesBloquesPartiel": {
                  "t": "boolean"
                },
                "colisEnCourse": {
                  "t": "dico",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        },
                        "reglement": {
                          "t": "dico",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        }
                      }
                    }
                  ]
                },
                "enDeuxiemePassage": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "passage": {
                          "t": "number"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    }
                  ]
                },
                "finDeService": {
                  "t": "dico",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "at": {
                          "t": "string"
                        },
                        "dispatcherAckId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "nextOwner": {
                          "t": "objet",
                          "cles": {
                            "kind": {
                              "t": "mot",
                              "v": "reassignment"
                            },
                            "ref": {
                              "t": "string"
                            }
                          }
                        },
                        "packageIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "at": {
                          "t": "string"
                        },
                        "dispatcherAckId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "nextOwner": {
                          "t": "objet",
                          "cles": {
                            "kind": {
                              "t": "mot",
                              "v": "return_to_hub_task"
                            },
                            "ref": {
                              "t": "string"
                            }
                          }
                        },
                        "packageIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        }
                      }
                    }
                  ]
                },
                "manifestes": {
                  "t": "dico",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "null"
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "objet",
                          "cles": {
                            "assignmentId": {
                              "t": "string"
                            },
                            "kind": {
                              "t": "mot",
                              "v": "livraison"
                            },
                            "orderId": {
                              "t": "string"
                            },
                            "stopId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            }
                          }
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "objet",
                          "cles": {
                            "assignmentId": {
                              "t": "string"
                            },
                            "kind": {
                              "t": "mot",
                              "v": "ramassage"
                            },
                            "orderId": {
                              "t": "string"
                            },
                            "stopId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            }
                          }
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "objet",
                          "cles": {
                            "assignmentId": {
                              "t": "string"
                            },
                            "kind": {
                              "t": "mot",
                              "v": "retour"
                            },
                            "orderId": {
                              "t": "string"
                            },
                            "stopId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            }
                          }
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    }
                  ]
                },
                "queued": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "admittedAt": {
                          "t": "string"
                        },
                        "colis": {
                          "t": "objet",
                          "cles": {
                            "orderIds": {
                              "t": "liste",
                              "de": [
                                {
                                  "t": "string"
                                }
                              ]
                            }
                          }
                        },
                        "location": {
                          "t": "objet",
                          "cles": {
                            "directions": {
                              "t": "string"
                            },
                            "landmark": {
                              "t": "string"
                            },
                            "maskedRelay": {
                              "t": "string"
                            },
                            "zone": {
                              "t": "string"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "admittedAt": {
                          "t": "string"
                        },
                        "location": {
                          "t": "objet",
                          "cles": {
                            "directions": {
                              "t": "string"
                            },
                            "landmark": {
                              "t": "string"
                            },
                            "maskedRelay": {
                              "t": "string"
                            },
                            "pin": {
                              "t": "objet",
                              "cles": {
                                "lat": {
                                  "t": "number"
                                },
                                "lng": {
                                  "t": "number"
                                }
                              }
                            },
                            "zone": {
                              "t": "string"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "admittedAt": {
                          "t": "string"
                        },
                        "location": {
                          "t": "objet",
                          "cles": {
                            "directions": {
                              "t": "string"
                            },
                            "landmark": {
                              "t": "string"
                            },
                            "maskedRelay": {
                              "t": "string"
                            },
                            "zone": {
                              "t": "string"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    }
                  ]
                },
                "riders": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignable": {
                          "t": "boolean"
                        },
                        "certified": {
                          "t": "boolean"
                        },
                        "displayName": {
                          "t": "string"
                        },
                        "phoneAlias": {
                          "t": "string"
                        },
                        "privacyAck": {
                          "t": "objet",
                          "cles": {
                            "ackAt": {
                              "t": "string"
                            },
                            "noticeVersion": {
                              "t": "string"
                            }
                          }
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "shift": {
                          "t": "objet",
                          "cles": {
                            "confirmedBy": {
                              "t": "string"
                            },
                            "startedAt": {
                              "t": "string"
                            },
                            "status": {
                              "t": "mot",
                              "v": "on_shift"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "assignable": {
                          "t": "boolean"
                        },
                        "certified": {
                          "t": "boolean"
                        },
                        "displayName": {
                          "t": "string"
                        },
                        "phoneAlias": {
                          "t": "string"
                        },
                        "privacyAck": {
                          "t": "objet",
                          "cles": {
                            "ackAt": {
                              "t": "string"
                            },
                            "noticeVersion": {
                              "t": "string"
                            }
                          }
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "shift": {
                          "t": "objet",
                          "cles": {
                            "status": {
                              "t": "mot",
                              "v": "off_shift"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "assignable": {
                          "t": "boolean"
                        },
                        "certified": {
                          "t": "boolean"
                        },
                        "displayName": {
                          "t": "string"
                        },
                        "phoneAlias": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "shift": {
                          "t": "objet",
                          "cles": {
                            "status": {
                              "t": "mot",
                              "v": "off_shift"
                            }
                          }
                        }
                      }
                    }
                  ]
                }
              }
            },
            "ok": {
              "t": "mot",
              "v": true
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "board": {
              "t": "objet",
              "cles": {
                "aReprogrammer": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "reasonCode": {
                          "t": "string"
                        },
                        "recordedAt": {
                          "t": "string"
                        },
                        "retourSeul": {
                          "t": "boolean"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "reasonCode": {
                          "t": "string"
                        },
                        "recordedAt": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    }
                  ]
                },
                "assignments": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "ackDeadline": {
                          "t": "string"
                        },
                        "assignedAt": {
                          "t": "string"
                        },
                        "assignmentId": {
                          "t": "string"
                        },
                        "correlationId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "lease": {
                          "t": "objet",
                          "cles": {
                            "riderId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            },
                            "version": {
                              "t": "number"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "acknowledged"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "ackDeadline": {
                          "t": "string"
                        },
                        "assignedAt": {
                          "t": "string"
                        },
                        "assignmentId": {
                          "t": "string"
                        },
                        "correlationId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "lease": {
                          "t": "objet",
                          "cles": {
                            "riderId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            },
                            "version": {
                              "t": "number"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active_unacknowledged"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    }
                  ]
                },
                "codesBloques": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "depuis": {
                          "t": "string"
                        },
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        }
                      }
                    }
                  ]
                },
                "colisEnCourse": {
                  "t": "dico",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        },
                        "reglement": {
                          "t": "dico",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        }
                      }
                    }
                  ]
                },
                "enDeuxiemePassage": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "passage": {
                          "t": "number"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    }
                  ]
                },
                "finDeService": {
                  "t": "dico",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "at": {
                          "t": "string"
                        },
                        "dispatcherAckId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "nextOwner": {
                          "t": "objet",
                          "cles": {
                            "kind": {
                              "t": "mot",
                              "v": "reassignment"
                            },
                            "ref": {
                              "t": "string"
                            }
                          }
                        },
                        "packageIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "at": {
                          "t": "string"
                        },
                        "dispatcherAckId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "nextOwner": {
                          "t": "objet",
                          "cles": {
                            "kind": {
                              "t": "mot",
                              "v": "return_to_hub_task"
                            },
                            "ref": {
                              "t": "string"
                            }
                          }
                        },
                        "packageIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        }
                      }
                    }
                  ]
                },
                "manifestes": {
                  "t": "dico",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "null"
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "objet",
                          "cles": {
                            "assignmentId": {
                              "t": "string"
                            },
                            "kind": {
                              "t": "mot",
                              "v": "livraison"
                            },
                            "orderId": {
                              "t": "string"
                            },
                            "stopId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            }
                          }
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "objet",
                          "cles": {
                            "assignmentId": {
                              "t": "string"
                            },
                            "kind": {
                              "t": "mot",
                              "v": "ramassage"
                            },
                            "orderId": {
                              "t": "string"
                            },
                            "stopId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            }
                          }
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "objet",
                          "cles": {
                            "assignmentId": {
                              "t": "string"
                            },
                            "kind": {
                              "t": "mot",
                              "v": "retour"
                            },
                            "orderId": {
                              "t": "string"
                            },
                            "stopId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            }
                          }
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    }
                  ]
                },
                "queued": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "admittedAt": {
                          "t": "string"
                        },
                        "colis": {
                          "t": "objet",
                          "cles": {
                            "orderIds": {
                              "t": "liste",
                              "de": [
                                {
                                  "t": "string"
                                }
                              ]
                            }
                          }
                        },
                        "location": {
                          "t": "objet",
                          "cles": {
                            "directions": {
                              "t": "string"
                            },
                            "landmark": {
                              "t": "string"
                            },
                            "maskedRelay": {
                              "t": "string"
                            },
                            "zone": {
                              "t": "string"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "admittedAt": {
                          "t": "string"
                        },
                        "location": {
                          "t": "objet",
                          "cles": {
                            "directions": {
                              "t": "string"
                            },
                            "landmark": {
                              "t": "string"
                            },
                            "maskedRelay": {
                              "t": "string"
                            },
                            "pin": {
                              "t": "objet",
                              "cles": {
                                "lat": {
                                  "t": "number"
                                },
                                "lng": {
                                  "t": "number"
                                }
                              }
                            },
                            "zone": {
                              "t": "string"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "admittedAt": {
                          "t": "string"
                        },
                        "location": {
                          "t": "objet",
                          "cles": {
                            "directions": {
                              "t": "string"
                            },
                            "landmark": {
                              "t": "string"
                            },
                            "maskedRelay": {
                              "t": "string"
                            },
                            "zone": {
                              "t": "string"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    }
                  ]
                },
                "riders": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignable": {
                          "t": "boolean"
                        },
                        "certified": {
                          "t": "boolean"
                        },
                        "displayName": {
                          "t": "string"
                        },
                        "phoneAlias": {
                          "t": "string"
                        },
                        "privacyAck": {
                          "t": "objet",
                          "cles": {
                            "ackAt": {
                              "t": "string"
                            },
                            "noticeVersion": {
                              "t": "string"
                            }
                          }
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "shift": {
                          "t": "objet",
                          "cles": {
                            "confirmedBy": {
                              "t": "string"
                            },
                            "startedAt": {
                              "t": "string"
                            },
                            "status": {
                              "t": "mot",
                              "v": "on_shift"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "assignable": {
                          "t": "boolean"
                        },
                        "certified": {
                          "t": "boolean"
                        },
                        "displayName": {
                          "t": "string"
                        },
                        "phoneAlias": {
                          "t": "string"
                        },
                        "privacyAck": {
                          "t": "objet",
                          "cles": {
                            "ackAt": {
                              "t": "string"
                            },
                            "noticeVersion": {
                              "t": "string"
                            }
                          }
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "shift": {
                          "t": "objet",
                          "cles": {
                            "status": {
                              "t": "mot",
                              "v": "off_shift"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "assignable": {
                          "t": "boolean"
                        },
                        "certified": {
                          "t": "boolean"
                        },
                        "displayName": {
                          "t": "string"
                        },
                        "phoneAlias": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "shift": {
                          "t": "objet",
                          "cles": {
                            "status": {
                              "t": "mot",
                              "v": "off_shift"
                            }
                          }
                        }
                      }
                    }
                  ]
                },
                "verrousBloques": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "depuis": {
                          "t": "string"
                        },
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "verrou": {
                          "t": "string"
                        }
                      }
                    }
                  ]
                }
              }
            },
            "ok": {
              "t": "mot",
              "v": true
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "board": {
              "t": "objet",
              "cles": {
                "aReprogrammer": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "reasonCode": {
                          "t": "string"
                        },
                        "recordedAt": {
                          "t": "string"
                        },
                        "retourSeul": {
                          "t": "boolean"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "reasonCode": {
                          "t": "string"
                        },
                        "recordedAt": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    }
                  ]
                },
                "assignments": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "ackDeadline": {
                          "t": "string"
                        },
                        "assignedAt": {
                          "t": "string"
                        },
                        "assignmentId": {
                          "t": "string"
                        },
                        "correlationId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "lease": {
                          "t": "objet",
                          "cles": {
                            "riderId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            },
                            "version": {
                              "t": "number"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "acknowledged"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "ackDeadline": {
                          "t": "string"
                        },
                        "assignedAt": {
                          "t": "string"
                        },
                        "assignmentId": {
                          "t": "string"
                        },
                        "correlationId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "lease": {
                          "t": "objet",
                          "cles": {
                            "riderId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            },
                            "version": {
                              "t": "number"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active_unacknowledged"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    }
                  ]
                },
                "codesBloques": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "depuis": {
                          "t": "string"
                        },
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        }
                      }
                    }
                  ]
                },
                "colisEnCourse": {
                  "t": "dico",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        },
                        "reglement": {
                          "t": "dico",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        }
                      }
                    }
                  ]
                },
                "enDeuxiemePassage": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "passage": {
                          "t": "number"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    }
                  ]
                },
                "finDeService": {
                  "t": "dico",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "at": {
                          "t": "string"
                        },
                        "dispatcherAckId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "nextOwner": {
                          "t": "objet",
                          "cles": {
                            "kind": {
                              "t": "mot",
                              "v": "reassignment"
                            },
                            "ref": {
                              "t": "string"
                            }
                          }
                        },
                        "packageIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "at": {
                          "t": "string"
                        },
                        "dispatcherAckId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "nextOwner": {
                          "t": "objet",
                          "cles": {
                            "kind": {
                              "t": "mot",
                              "v": "return_to_hub_task"
                            },
                            "ref": {
                              "t": "string"
                            }
                          }
                        },
                        "packageIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        }
                      }
                    }
                  ]
                },
                "manifestes": {
                  "t": "dico",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "null"
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "objet",
                          "cles": {
                            "assignmentId": {
                              "t": "string"
                            },
                            "kind": {
                              "t": "mot",
                              "v": "livraison"
                            },
                            "orderId": {
                              "t": "string"
                            },
                            "stopId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            }
                          }
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "objet",
                          "cles": {
                            "assignmentId": {
                              "t": "string"
                            },
                            "kind": {
                              "t": "mot",
                              "v": "ramassage"
                            },
                            "orderId": {
                              "t": "string"
                            },
                            "stopId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            }
                          }
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "objet",
                          "cles": {
                            "assignmentId": {
                              "t": "string"
                            },
                            "kind": {
                              "t": "mot",
                              "v": "retour"
                            },
                            "orderId": {
                              "t": "string"
                            },
                            "stopId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            }
                          }
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    }
                  ]
                },
                "queued": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "admittedAt": {
                          "t": "string"
                        },
                        "colis": {
                          "t": "objet",
                          "cles": {
                            "orderIds": {
                              "t": "liste",
                              "de": [
                                {
                                  "t": "string"
                                }
                              ]
                            }
                          }
                        },
                        "location": {
                          "t": "objet",
                          "cles": {
                            "directions": {
                              "t": "string"
                            },
                            "landmark": {
                              "t": "string"
                            },
                            "maskedRelay": {
                              "t": "string"
                            },
                            "zone": {
                              "t": "string"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "admittedAt": {
                          "t": "string"
                        },
                        "location": {
                          "t": "objet",
                          "cles": {
                            "directions": {
                              "t": "string"
                            },
                            "landmark": {
                              "t": "string"
                            },
                            "maskedRelay": {
                              "t": "string"
                            },
                            "pin": {
                              "t": "objet",
                              "cles": {
                                "lat": {
                                  "t": "number"
                                },
                                "lng": {
                                  "t": "number"
                                }
                              }
                            },
                            "zone": {
                              "t": "string"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "admittedAt": {
                          "t": "string"
                        },
                        "location": {
                          "t": "objet",
                          "cles": {
                            "directions": {
                              "t": "string"
                            },
                            "landmark": {
                              "t": "string"
                            },
                            "maskedRelay": {
                              "t": "string"
                            },
                            "zone": {
                              "t": "string"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    }
                  ]
                },
                "riders": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignable": {
                          "t": "boolean"
                        },
                        "certified": {
                          "t": "boolean"
                        },
                        "displayName": {
                          "t": "string"
                        },
                        "phoneAlias": {
                          "t": "string"
                        },
                        "privacyAck": {
                          "t": "objet",
                          "cles": {
                            "ackAt": {
                              "t": "string"
                            },
                            "noticeVersion": {
                              "t": "string"
                            }
                          }
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "shift": {
                          "t": "objet",
                          "cles": {
                            "confirmedBy": {
                              "t": "string"
                            },
                            "startedAt": {
                              "t": "string"
                            },
                            "status": {
                              "t": "mot",
                              "v": "on_shift"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "assignable": {
                          "t": "boolean"
                        },
                        "certified": {
                          "t": "boolean"
                        },
                        "displayName": {
                          "t": "string"
                        },
                        "phoneAlias": {
                          "t": "string"
                        },
                        "privacyAck": {
                          "t": "objet",
                          "cles": {
                            "ackAt": {
                              "t": "string"
                            },
                            "noticeVersion": {
                              "t": "string"
                            }
                          }
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "shift": {
                          "t": "objet",
                          "cles": {
                            "status": {
                              "t": "mot",
                              "v": "off_shift"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "assignable": {
                          "t": "boolean"
                        },
                        "certified": {
                          "t": "boolean"
                        },
                        "displayName": {
                          "t": "string"
                        },
                        "phoneAlias": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "shift": {
                          "t": "objet",
                          "cles": {
                            "status": {
                              "t": "mot",
                              "v": "off_shift"
                            }
                          }
                        }
                      }
                    }
                  ]
                }
              }
            },
            "ok": {
              "t": "mot",
              "v": true
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "board": {
              "t": "objet",
              "cles": {
                "aReprogrammer": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "reasonCode": {
                          "t": "string"
                        },
                        "recordedAt": {
                          "t": "string"
                        },
                        "retourSeul": {
                          "t": "boolean"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "reasonCode": {
                          "t": "string"
                        },
                        "recordedAt": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    }
                  ]
                },
                "assignments": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "ackDeadline": {
                          "t": "string"
                        },
                        "assignedAt": {
                          "t": "string"
                        },
                        "assignmentId": {
                          "t": "string"
                        },
                        "correlationId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "lease": {
                          "t": "objet",
                          "cles": {
                            "riderId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            },
                            "version": {
                              "t": "number"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "acknowledged"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "ackDeadline": {
                          "t": "string"
                        },
                        "assignedAt": {
                          "t": "string"
                        },
                        "assignmentId": {
                          "t": "string"
                        },
                        "correlationId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "lease": {
                          "t": "objet",
                          "cles": {
                            "riderId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            },
                            "version": {
                              "t": "number"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active_unacknowledged"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    }
                  ]
                },
                "codesBloquesPartiel": {
                  "t": "boolean"
                },
                "colisEnCourse": {
                  "t": "dico",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        },
                        "reglement": {
                          "t": "dico",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        }
                      }
                    }
                  ]
                },
                "enDeuxiemePassage": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "passage": {
                          "t": "number"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    }
                  ]
                },
                "finDeService": {
                  "t": "dico",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "at": {
                          "t": "string"
                        },
                        "dispatcherAckId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "nextOwner": {
                          "t": "objet",
                          "cles": {
                            "kind": {
                              "t": "mot",
                              "v": "reassignment"
                            },
                            "ref": {
                              "t": "string"
                            }
                          }
                        },
                        "packageIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "at": {
                          "t": "string"
                        },
                        "dispatcherAckId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "nextOwner": {
                          "t": "objet",
                          "cles": {
                            "kind": {
                              "t": "mot",
                              "v": "return_to_hub_task"
                            },
                            "ref": {
                              "t": "string"
                            }
                          }
                        },
                        "packageIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        }
                      }
                    }
                  ]
                },
                "gardiensPartiel": {
                  "t": "boolean"
                },
                "manifestes": {
                  "t": "dico",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "null"
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "objet",
                          "cles": {
                            "assignmentId": {
                              "t": "string"
                            },
                            "kind": {
                              "t": "mot",
                              "v": "livraison"
                            },
                            "orderId": {
                              "t": "string"
                            },
                            "stopId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            }
                          }
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "objet",
                          "cles": {
                            "assignmentId": {
                              "t": "string"
                            },
                            "kind": {
                              "t": "mot",
                              "v": "ramassage"
                            },
                            "orderId": {
                              "t": "string"
                            },
                            "stopId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            }
                          }
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "objet",
                          "cles": {
                            "assignmentId": {
                              "t": "string"
                            },
                            "kind": {
                              "t": "mot",
                              "v": "retour"
                            },
                            "orderId": {
                              "t": "string"
                            },
                            "stopId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            }
                          }
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    }
                  ]
                },
                "queued": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "admittedAt": {
                          "t": "string"
                        },
                        "colis": {
                          "t": "objet",
                          "cles": {
                            "orderIds": {
                              "t": "liste",
                              "de": [
                                {
                                  "t": "string"
                                }
                              ]
                            }
                          }
                        },
                        "location": {
                          "t": "objet",
                          "cles": {
                            "directions": {
                              "t": "string"
                            },
                            "landmark": {
                              "t": "string"
                            },
                            "maskedRelay": {
                              "t": "string"
                            },
                            "zone": {
                              "t": "string"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "admittedAt": {
                          "t": "string"
                        },
                        "location": {
                          "t": "objet",
                          "cles": {
                            "directions": {
                              "t": "string"
                            },
                            "landmark": {
                              "t": "string"
                            },
                            "maskedRelay": {
                              "t": "string"
                            },
                            "pin": {
                              "t": "objet",
                              "cles": {
                                "lat": {
                                  "t": "number"
                                },
                                "lng": {
                                  "t": "number"
                                }
                              }
                            },
                            "zone": {
                              "t": "string"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "admittedAt": {
                          "t": "string"
                        },
                        "location": {
                          "t": "objet",
                          "cles": {
                            "directions": {
                              "t": "string"
                            },
                            "landmark": {
                              "t": "string"
                            },
                            "maskedRelay": {
                              "t": "string"
                            },
                            "zone": {
                              "t": "string"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    }
                  ]
                },
                "riders": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignable": {
                          "t": "boolean"
                        },
                        "certified": {
                          "t": "boolean"
                        },
                        "displayName": {
                          "t": "string"
                        },
                        "phoneAlias": {
                          "t": "string"
                        },
                        "privacyAck": {
                          "t": "objet",
                          "cles": {
                            "ackAt": {
                              "t": "string"
                            },
                            "noticeVersion": {
                              "t": "string"
                            }
                          }
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "shift": {
                          "t": "objet",
                          "cles": {
                            "confirmedBy": {
                              "t": "string"
                            },
                            "startedAt": {
                              "t": "string"
                            },
                            "status": {
                              "t": "mot",
                              "v": "on_shift"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "assignable": {
                          "t": "boolean"
                        },
                        "certified": {
                          "t": "boolean"
                        },
                        "displayName": {
                          "t": "string"
                        },
                        "phoneAlias": {
                          "t": "string"
                        },
                        "privacyAck": {
                          "t": "objet",
                          "cles": {
                            "ackAt": {
                              "t": "string"
                            },
                            "noticeVersion": {
                              "t": "string"
                            }
                          }
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "shift": {
                          "t": "objet",
                          "cles": {
                            "status": {
                              "t": "mot",
                              "v": "off_shift"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "assignable": {
                          "t": "boolean"
                        },
                        "certified": {
                          "t": "boolean"
                        },
                        "displayName": {
                          "t": "string"
                        },
                        "phoneAlias": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "shift": {
                          "t": "objet",
                          "cles": {
                            "status": {
                              "t": "mot",
                              "v": "off_shift"
                            }
                          }
                        }
                      }
                    }
                  ]
                }
              }
            },
            "ok": {
              "t": "mot",
              "v": true
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "board": {
              "t": "objet",
              "cles": {
                "aReprogrammer": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "reasonCode": {
                          "t": "string"
                        },
                        "recordedAt": {
                          "t": "string"
                        },
                        "retourSeul": {
                          "t": "boolean"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "reasonCode": {
                          "t": "string"
                        },
                        "recordedAt": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    }
                  ]
                },
                "assignments": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "ackDeadline": {
                          "t": "string"
                        },
                        "assignedAt": {
                          "t": "string"
                        },
                        "assignmentId": {
                          "t": "string"
                        },
                        "correlationId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "lease": {
                          "t": "objet",
                          "cles": {
                            "riderId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            },
                            "version": {
                              "t": "number"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "acknowledged"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "ackDeadline": {
                          "t": "string"
                        },
                        "assignedAt": {
                          "t": "string"
                        },
                        "assignmentId": {
                          "t": "string"
                        },
                        "correlationId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "lease": {
                          "t": "objet",
                          "cles": {
                            "riderId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            },
                            "version": {
                              "t": "number"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active_unacknowledged"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    }
                  ]
                },
                "codesBloquesPartiel": {
                  "t": "boolean"
                },
                "colisEnCourse": {
                  "t": "dico",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        },
                        "reglement": {
                          "t": "dico",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        }
                      }
                    }
                  ]
                },
                "enDeuxiemePassage": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "passage": {
                          "t": "number"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    }
                  ]
                },
                "finDeService": {
                  "t": "dico",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "at": {
                          "t": "string"
                        },
                        "dispatcherAckId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "nextOwner": {
                          "t": "objet",
                          "cles": {
                            "kind": {
                              "t": "mot",
                              "v": "reassignment"
                            },
                            "ref": {
                              "t": "string"
                            }
                          }
                        },
                        "packageIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "at": {
                          "t": "string"
                        },
                        "dispatcherAckId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "nextOwner": {
                          "t": "objet",
                          "cles": {
                            "kind": {
                              "t": "mot",
                              "v": "return_to_hub_task"
                            },
                            "ref": {
                              "t": "string"
                            }
                          }
                        },
                        "packageIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        }
                      }
                    }
                  ]
                },
                "manifestes": {
                  "t": "dico",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "null"
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "objet",
                          "cles": {
                            "assignmentId": {
                              "t": "string"
                            },
                            "kind": {
                              "t": "mot",
                              "v": "livraison"
                            },
                            "orderId": {
                              "t": "string"
                            },
                            "stopId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            }
                          }
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "objet",
                          "cles": {
                            "assignmentId": {
                              "t": "string"
                            },
                            "kind": {
                              "t": "mot",
                              "v": "ramassage"
                            },
                            "orderId": {
                              "t": "string"
                            },
                            "stopId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            }
                          }
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "objet",
                          "cles": {
                            "assignmentId": {
                              "t": "string"
                            },
                            "kind": {
                              "t": "mot",
                              "v": "retour"
                            },
                            "orderId": {
                              "t": "string"
                            },
                            "stopId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            }
                          }
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    }
                  ]
                },
                "queued": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "admittedAt": {
                          "t": "string"
                        },
                        "colis": {
                          "t": "objet",
                          "cles": {
                            "orderIds": {
                              "t": "liste",
                              "de": [
                                {
                                  "t": "string"
                                }
                              ]
                            }
                          }
                        },
                        "location": {
                          "t": "objet",
                          "cles": {
                            "directions": {
                              "t": "string"
                            },
                            "landmark": {
                              "t": "string"
                            },
                            "maskedRelay": {
                              "t": "string"
                            },
                            "zone": {
                              "t": "string"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "admittedAt": {
                          "t": "string"
                        },
                        "location": {
                          "t": "objet",
                          "cles": {
                            "directions": {
                              "t": "string"
                            },
                            "landmark": {
                              "t": "string"
                            },
                            "maskedRelay": {
                              "t": "string"
                            },
                            "pin": {
                              "t": "objet",
                              "cles": {
                                "lat": {
                                  "t": "number"
                                },
                                "lng": {
                                  "t": "number"
                                }
                              }
                            },
                            "zone": {
                              "t": "string"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "admittedAt": {
                          "t": "string"
                        },
                        "location": {
                          "t": "objet",
                          "cles": {
                            "directions": {
                              "t": "string"
                            },
                            "landmark": {
                              "t": "string"
                            },
                            "maskedRelay": {
                              "t": "string"
                            },
                            "zone": {
                              "t": "string"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    }
                  ]
                },
                "riders": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignable": {
                          "t": "boolean"
                        },
                        "certified": {
                          "t": "boolean"
                        },
                        "displayName": {
                          "t": "string"
                        },
                        "phoneAlias": {
                          "t": "string"
                        },
                        "privacyAck": {
                          "t": "objet",
                          "cles": {
                            "ackAt": {
                              "t": "string"
                            },
                            "noticeVersion": {
                              "t": "string"
                            }
                          }
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "shift": {
                          "t": "objet",
                          "cles": {
                            "confirmedBy": {
                              "t": "string"
                            },
                            "startedAt": {
                              "t": "string"
                            },
                            "status": {
                              "t": "mot",
                              "v": "on_shift"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "assignable": {
                          "t": "boolean"
                        },
                        "certified": {
                          "t": "boolean"
                        },
                        "displayName": {
                          "t": "string"
                        },
                        "phoneAlias": {
                          "t": "string"
                        },
                        "privacyAck": {
                          "t": "objet",
                          "cles": {
                            "ackAt": {
                              "t": "string"
                            },
                            "noticeVersion": {
                              "t": "string"
                            }
                          }
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "shift": {
                          "t": "objet",
                          "cles": {
                            "status": {
                              "t": "mot",
                              "v": "off_shift"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "assignable": {
                          "t": "boolean"
                        },
                        "certified": {
                          "t": "boolean"
                        },
                        "displayName": {
                          "t": "string"
                        },
                        "phoneAlias": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "shift": {
                          "t": "objet",
                          "cles": {
                            "status": {
                              "t": "mot",
                              "v": "off_shift"
                            }
                          }
                        }
                      }
                    }
                  ]
                }
              }
            },
            "ok": {
              "t": "mot",
              "v": true
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "board": {
              "t": "objet",
              "cles": {
                "aReprogrammer": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "reasonCode": {
                          "t": "string"
                        },
                        "recordedAt": {
                          "t": "string"
                        },
                        "retourSeul": {
                          "t": "boolean"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "reasonCode": {
                          "t": "string"
                        },
                        "recordedAt": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    }
                  ]
                },
                "assignments": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "ackDeadline": {
                          "t": "string"
                        },
                        "assignedAt": {
                          "t": "string"
                        },
                        "assignmentId": {
                          "t": "string"
                        },
                        "correlationId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "lease": {
                          "t": "objet",
                          "cles": {
                            "riderId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            },
                            "version": {
                              "t": "number"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "acknowledged"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "ackDeadline": {
                          "t": "string"
                        },
                        "assignedAt": {
                          "t": "string"
                        },
                        "assignmentId": {
                          "t": "string"
                        },
                        "correlationId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "lease": {
                          "t": "objet",
                          "cles": {
                            "riderId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            },
                            "version": {
                              "t": "number"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active_unacknowledged"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    }
                  ]
                },
                "colisEnCourse": {
                  "t": "dico",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        },
                        "reglement": {
                          "t": "dico",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        }
                      }
                    }
                  ]
                },
                "colisSansCourse": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "asOf": {
                          "t": "string"
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "packageId": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        }
                      }
                    }
                  ]
                },
                "enDeuxiemePassage": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "passage": {
                          "t": "number"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    }
                  ]
                },
                "finDeService": {
                  "t": "dico",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "at": {
                          "t": "string"
                        },
                        "dispatcherAckId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "nextOwner": {
                          "t": "objet",
                          "cles": {
                            "kind": {
                              "t": "mot",
                              "v": "reassignment"
                            },
                            "ref": {
                              "t": "string"
                            }
                          }
                        },
                        "packageIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "at": {
                          "t": "string"
                        },
                        "dispatcherAckId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "nextOwner": {
                          "t": "objet",
                          "cles": {
                            "kind": {
                              "t": "mot",
                              "v": "return_to_hub_task"
                            },
                            "ref": {
                              "t": "string"
                            }
                          }
                        },
                        "packageIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        }
                      }
                    }
                  ]
                },
                "manifestes": {
                  "t": "dico",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "null"
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "objet",
                          "cles": {
                            "assignmentId": {
                              "t": "string"
                            },
                            "kind": {
                              "t": "mot",
                              "v": "livraison"
                            },
                            "orderId": {
                              "t": "string"
                            },
                            "stopId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            }
                          }
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "objet",
                          "cles": {
                            "assignmentId": {
                              "t": "string"
                            },
                            "kind": {
                              "t": "mot",
                              "v": "ramassage"
                            },
                            "orderId": {
                              "t": "string"
                            },
                            "stopId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            }
                          }
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "objet",
                          "cles": {
                            "assignmentId": {
                              "t": "string"
                            },
                            "kind": {
                              "t": "mot",
                              "v": "retour"
                            },
                            "orderId": {
                              "t": "string"
                            },
                            "stopId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            }
                          }
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    }
                  ]
                },
                "queued": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "admittedAt": {
                          "t": "string"
                        },
                        "colis": {
                          "t": "objet",
                          "cles": {
                            "orderIds": {
                              "t": "liste",
                              "de": [
                                {
                                  "t": "string"
                                }
                              ]
                            }
                          }
                        },
                        "location": {
                          "t": "objet",
                          "cles": {
                            "directions": {
                              "t": "string"
                            },
                            "landmark": {
                              "t": "string"
                            },
                            "maskedRelay": {
                              "t": "string"
                            },
                            "zone": {
                              "t": "string"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "admittedAt": {
                          "t": "string"
                        },
                        "location": {
                          "t": "objet",
                          "cles": {
                            "directions": {
                              "t": "string"
                            },
                            "landmark": {
                              "t": "string"
                            },
                            "maskedRelay": {
                              "t": "string"
                            },
                            "pin": {
                              "t": "objet",
                              "cles": {
                                "lat": {
                                  "t": "number"
                                },
                                "lng": {
                                  "t": "number"
                                }
                              }
                            },
                            "zone": {
                              "t": "string"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "admittedAt": {
                          "t": "string"
                        },
                        "location": {
                          "t": "objet",
                          "cles": {
                            "directions": {
                              "t": "string"
                            },
                            "landmark": {
                              "t": "string"
                            },
                            "maskedRelay": {
                              "t": "string"
                            },
                            "zone": {
                              "t": "string"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    }
                  ]
                },
                "riders": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignable": {
                          "t": "boolean"
                        },
                        "certified": {
                          "t": "boolean"
                        },
                        "displayName": {
                          "t": "string"
                        },
                        "phoneAlias": {
                          "t": "string"
                        },
                        "privacyAck": {
                          "t": "objet",
                          "cles": {
                            "ackAt": {
                              "t": "string"
                            },
                            "noticeVersion": {
                              "t": "string"
                            }
                          }
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "shift": {
                          "t": "objet",
                          "cles": {
                            "confirmedBy": {
                              "t": "string"
                            },
                            "startedAt": {
                              "t": "string"
                            },
                            "status": {
                              "t": "mot",
                              "v": "on_shift"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "assignable": {
                          "t": "boolean"
                        },
                        "certified": {
                          "t": "boolean"
                        },
                        "displayName": {
                          "t": "string"
                        },
                        "phoneAlias": {
                          "t": "string"
                        },
                        "privacyAck": {
                          "t": "objet",
                          "cles": {
                            "ackAt": {
                              "t": "string"
                            },
                            "noticeVersion": {
                              "t": "string"
                            }
                          }
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "shift": {
                          "t": "objet",
                          "cles": {
                            "status": {
                              "t": "mot",
                              "v": "off_shift"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "assignable": {
                          "t": "boolean"
                        },
                        "certified": {
                          "t": "boolean"
                        },
                        "displayName": {
                          "t": "string"
                        },
                        "phoneAlias": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "shift": {
                          "t": "objet",
                          "cles": {
                            "status": {
                              "t": "mot",
                              "v": "off_shift"
                            }
                          }
                        }
                      }
                    }
                  ]
                }
              }
            },
            "ok": {
              "t": "mot",
              "v": true
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "board": {
              "t": "objet",
              "cles": {
                "aReprogrammer": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "reasonCode": {
                          "t": "string"
                        },
                        "recordedAt": {
                          "t": "string"
                        },
                        "retourSeul": {
                          "t": "boolean"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "reasonCode": {
                          "t": "string"
                        },
                        "recordedAt": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    }
                  ]
                },
                "assignments": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "ackDeadline": {
                          "t": "string"
                        },
                        "assignedAt": {
                          "t": "string"
                        },
                        "assignmentId": {
                          "t": "string"
                        },
                        "correlationId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "lease": {
                          "t": "objet",
                          "cles": {
                            "riderId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            },
                            "version": {
                              "t": "number"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "acknowledged"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "ackDeadline": {
                          "t": "string"
                        },
                        "assignedAt": {
                          "t": "string"
                        },
                        "assignmentId": {
                          "t": "string"
                        },
                        "correlationId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "lease": {
                          "t": "objet",
                          "cles": {
                            "riderId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            },
                            "version": {
                              "t": "number"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active_unacknowledged"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    }
                  ]
                },
                "colisEnCourse": {
                  "t": "dico",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        },
                        "reglement": {
                          "t": "dico",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        }
                      }
                    }
                  ]
                },
                "enDeuxiemePassage": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "passage": {
                          "t": "number"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    }
                  ]
                },
                "finDeService": {
                  "t": "dico",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "at": {
                          "t": "string"
                        },
                        "dispatcherAckId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "nextOwner": {
                          "t": "objet",
                          "cles": {
                            "kind": {
                              "t": "mot",
                              "v": "reassignment"
                            },
                            "ref": {
                              "t": "string"
                            }
                          }
                        },
                        "packageIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "at": {
                          "t": "string"
                        },
                        "dispatcherAckId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "nextOwner": {
                          "t": "objet",
                          "cles": {
                            "kind": {
                              "t": "mot",
                              "v": "return_to_hub_task"
                            },
                            "ref": {
                              "t": "string"
                            }
                          }
                        },
                        "packageIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        }
                      }
                    }
                  ]
                },
                "gardiensPartiel": {
                  "t": "boolean"
                },
                "manifestes": {
                  "t": "dico",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "null"
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "objet",
                          "cles": {
                            "assignmentId": {
                              "t": "string"
                            },
                            "kind": {
                              "t": "mot",
                              "v": "livraison"
                            },
                            "orderId": {
                              "t": "string"
                            },
                            "stopId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            }
                          }
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "objet",
                          "cles": {
                            "assignmentId": {
                              "t": "string"
                            },
                            "kind": {
                              "t": "mot",
                              "v": "ramassage"
                            },
                            "orderId": {
                              "t": "string"
                            },
                            "stopId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            }
                          }
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "objet",
                          "cles": {
                            "assignmentId": {
                              "t": "string"
                            },
                            "kind": {
                              "t": "mot",
                              "v": "retour"
                            },
                            "orderId": {
                              "t": "string"
                            },
                            "stopId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            }
                          }
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    }
                  ]
                },
                "queued": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "admittedAt": {
                          "t": "string"
                        },
                        "colis": {
                          "t": "objet",
                          "cles": {
                            "orderIds": {
                              "t": "liste",
                              "de": [
                                {
                                  "t": "string"
                                }
                              ]
                            }
                          }
                        },
                        "location": {
                          "t": "objet",
                          "cles": {
                            "directions": {
                              "t": "string"
                            },
                            "landmark": {
                              "t": "string"
                            },
                            "maskedRelay": {
                              "t": "string"
                            },
                            "zone": {
                              "t": "string"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "admittedAt": {
                          "t": "string"
                        },
                        "location": {
                          "t": "objet",
                          "cles": {
                            "directions": {
                              "t": "string"
                            },
                            "landmark": {
                              "t": "string"
                            },
                            "maskedRelay": {
                              "t": "string"
                            },
                            "pin": {
                              "t": "objet",
                              "cles": {
                                "lat": {
                                  "t": "number"
                                },
                                "lng": {
                                  "t": "number"
                                }
                              }
                            },
                            "zone": {
                              "t": "string"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "admittedAt": {
                          "t": "string"
                        },
                        "location": {
                          "t": "objet",
                          "cles": {
                            "directions": {
                              "t": "string"
                            },
                            "landmark": {
                              "t": "string"
                            },
                            "maskedRelay": {
                              "t": "string"
                            },
                            "zone": {
                              "t": "string"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    }
                  ]
                },
                "riders": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignable": {
                          "t": "boolean"
                        },
                        "certified": {
                          "t": "boolean"
                        },
                        "displayName": {
                          "t": "string"
                        },
                        "phoneAlias": {
                          "t": "string"
                        },
                        "privacyAck": {
                          "t": "objet",
                          "cles": {
                            "ackAt": {
                              "t": "string"
                            },
                            "noticeVersion": {
                              "t": "string"
                            }
                          }
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "shift": {
                          "t": "objet",
                          "cles": {
                            "confirmedBy": {
                              "t": "string"
                            },
                            "startedAt": {
                              "t": "string"
                            },
                            "status": {
                              "t": "mot",
                              "v": "on_shift"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "assignable": {
                          "t": "boolean"
                        },
                        "certified": {
                          "t": "boolean"
                        },
                        "displayName": {
                          "t": "string"
                        },
                        "phoneAlias": {
                          "t": "string"
                        },
                        "privacyAck": {
                          "t": "objet",
                          "cles": {
                            "ackAt": {
                              "t": "string"
                            },
                            "noticeVersion": {
                              "t": "string"
                            }
                          }
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "shift": {
                          "t": "objet",
                          "cles": {
                            "status": {
                              "t": "mot",
                              "v": "off_shift"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "assignable": {
                          "t": "boolean"
                        },
                        "certified": {
                          "t": "boolean"
                        },
                        "displayName": {
                          "t": "string"
                        },
                        "phoneAlias": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "shift": {
                          "t": "objet",
                          "cles": {
                            "status": {
                              "t": "mot",
                              "v": "off_shift"
                            }
                          }
                        }
                      }
                    }
                  ]
                }
              }
            },
            "ok": {
              "t": "mot",
              "v": true
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "board": {
              "t": "objet",
              "cles": {
                "aReprogrammer": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "reasonCode": {
                          "t": "string"
                        },
                        "recordedAt": {
                          "t": "string"
                        },
                        "retourSeul": {
                          "t": "boolean"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "reasonCode": {
                          "t": "string"
                        },
                        "recordedAt": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    }
                  ]
                },
                "assignments": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "ackDeadline": {
                          "t": "string"
                        },
                        "assignedAt": {
                          "t": "string"
                        },
                        "assignmentId": {
                          "t": "string"
                        },
                        "correlationId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "lease": {
                          "t": "objet",
                          "cles": {
                            "riderId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            },
                            "version": {
                              "t": "number"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "acknowledged"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "ackDeadline": {
                          "t": "string"
                        },
                        "assignedAt": {
                          "t": "string"
                        },
                        "assignmentId": {
                          "t": "string"
                        },
                        "correlationId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "lease": {
                          "t": "objet",
                          "cles": {
                            "riderId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            },
                            "version": {
                              "t": "number"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active_unacknowledged"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    }
                  ]
                },
                "colisEnCourse": {
                  "t": "dico",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        },
                        "reglement": {
                          "t": "dico",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        }
                      }
                    }
                  ]
                },
                "enDeuxiemePassage": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "passage": {
                          "t": "number"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    }
                  ]
                },
                "finDeService": {
                  "t": "dico",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "at": {
                          "t": "string"
                        },
                        "dispatcherAckId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "nextOwner": {
                          "t": "objet",
                          "cles": {
                            "kind": {
                              "t": "mot",
                              "v": "reassignment"
                            },
                            "ref": {
                              "t": "string"
                            }
                          }
                        },
                        "packageIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "at": {
                          "t": "string"
                        },
                        "dispatcherAckId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "nextOwner": {
                          "t": "objet",
                          "cles": {
                            "kind": {
                              "t": "mot",
                              "v": "return_to_hub_task"
                            },
                            "ref": {
                              "t": "string"
                            }
                          }
                        },
                        "packageIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        }
                      }
                    }
                  ]
                },
                "manifestes": {
                  "t": "dico",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "null"
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "objet",
                          "cles": {
                            "assignmentId": {
                              "t": "string"
                            },
                            "kind": {
                              "t": "mot",
                              "v": "livraison"
                            },
                            "orderId": {
                              "t": "string"
                            },
                            "stopId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            }
                          }
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "objet",
                          "cles": {
                            "assignmentId": {
                              "t": "string"
                            },
                            "kind": {
                              "t": "mot",
                              "v": "ramassage"
                            },
                            "orderId": {
                              "t": "string"
                            },
                            "stopId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            }
                          }
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "objet",
                          "cles": {
                            "assignmentId": {
                              "t": "string"
                            },
                            "kind": {
                              "t": "mot",
                              "v": "retour"
                            },
                            "orderId": {
                              "t": "string"
                            },
                            "stopId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            }
                          }
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    }
                  ]
                },
                "queued": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "admittedAt": {
                          "t": "string"
                        },
                        "colis": {
                          "t": "objet",
                          "cles": {
                            "orderIds": {
                              "t": "liste",
                              "de": [
                                {
                                  "t": "string"
                                }
                              ]
                            }
                          }
                        },
                        "location": {
                          "t": "objet",
                          "cles": {
                            "directions": {
                              "t": "string"
                            },
                            "landmark": {
                              "t": "string"
                            },
                            "maskedRelay": {
                              "t": "string"
                            },
                            "zone": {
                              "t": "string"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "admittedAt": {
                          "t": "string"
                        },
                        "location": {
                          "t": "objet",
                          "cles": {
                            "directions": {
                              "t": "string"
                            },
                            "landmark": {
                              "t": "string"
                            },
                            "maskedRelay": {
                              "t": "string"
                            },
                            "pin": {
                              "t": "objet",
                              "cles": {
                                "lat": {
                                  "t": "number"
                                },
                                "lng": {
                                  "t": "number"
                                }
                              }
                            },
                            "zone": {
                              "t": "string"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "admittedAt": {
                          "t": "string"
                        },
                        "location": {
                          "t": "objet",
                          "cles": {
                            "directions": {
                              "t": "string"
                            },
                            "landmark": {
                              "t": "string"
                            },
                            "maskedRelay": {
                              "t": "string"
                            },
                            "zone": {
                              "t": "string"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    }
                  ]
                },
                "riders": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignable": {
                          "t": "boolean"
                        },
                        "certified": {
                          "t": "boolean"
                        },
                        "displayName": {
                          "t": "string"
                        },
                        "phoneAlias": {
                          "t": "string"
                        },
                        "privacyAck": {
                          "t": "objet",
                          "cles": {
                            "ackAt": {
                              "t": "string"
                            },
                            "noticeVersion": {
                              "t": "string"
                            }
                          }
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "shift": {
                          "t": "objet",
                          "cles": {
                            "confirmedBy": {
                              "t": "string"
                            },
                            "startedAt": {
                              "t": "string"
                            },
                            "status": {
                              "t": "mot",
                              "v": "on_shift"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "assignable": {
                          "t": "boolean"
                        },
                        "certified": {
                          "t": "boolean"
                        },
                        "displayName": {
                          "t": "string"
                        },
                        "phoneAlias": {
                          "t": "string"
                        },
                        "privacyAck": {
                          "t": "objet",
                          "cles": {
                            "ackAt": {
                              "t": "string"
                            },
                            "noticeVersion": {
                              "t": "string"
                            }
                          }
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "shift": {
                          "t": "objet",
                          "cles": {
                            "status": {
                              "t": "mot",
                              "v": "off_shift"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "assignable": {
                          "t": "boolean"
                        },
                        "certified": {
                          "t": "boolean"
                        },
                        "displayName": {
                          "t": "string"
                        },
                        "phoneAlias": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "shift": {
                          "t": "objet",
                          "cles": {
                            "status": {
                              "t": "mot",
                              "v": "off_shift"
                            }
                          }
                        }
                      }
                    }
                  ]
                },
                "verrousBloques": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "depuis": {
                          "t": "string"
                        },
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "verrou": {
                          "t": "string"
                        }
                      }
                    }
                  ]
                }
              }
            },
            "ok": {
              "t": "mot",
              "v": true
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "board": {
              "t": "objet",
              "cles": {
                "aReprogrammer": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "reasonCode": {
                          "t": "string"
                        },
                        "recordedAt": {
                          "t": "string"
                        },
                        "retourSeul": {
                          "t": "boolean"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "reasonCode": {
                          "t": "string"
                        },
                        "recordedAt": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    }
                  ]
                },
                "assignments": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "ackDeadline": {
                          "t": "string"
                        },
                        "assignedAt": {
                          "t": "string"
                        },
                        "assignmentId": {
                          "t": "string"
                        },
                        "correlationId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "lease": {
                          "t": "objet",
                          "cles": {
                            "riderId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            },
                            "version": {
                              "t": "number"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "acknowledged"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "ackDeadline": {
                          "t": "string"
                        },
                        "assignedAt": {
                          "t": "string"
                        },
                        "assignmentId": {
                          "t": "string"
                        },
                        "correlationId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "lease": {
                          "t": "objet",
                          "cles": {
                            "riderId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            },
                            "version": {
                              "t": "number"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active_unacknowledged"
                        },
                        "taskId": {
                          "t": "string"
                        }
                      }
                    }
                  ]
                },
                "colisEnCourse": {
                  "t": "dico",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "orderIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "packageId": {
                          "t": "string"
                        },
                        "reglement": {
                          "t": "dico",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        }
                      }
                    }
                  ]
                },
                "enDeuxiemePassage": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignmentId": {
                          "t": "string"
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "passage": {
                          "t": "number"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    }
                  ]
                },
                "finDeService": {
                  "t": "dico",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "at": {
                          "t": "string"
                        },
                        "dispatcherAckId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "nextOwner": {
                          "t": "objet",
                          "cles": {
                            "kind": {
                              "t": "mot",
                              "v": "reassignment"
                            },
                            "ref": {
                              "t": "string"
                            }
                          }
                        },
                        "packageIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "at": {
                          "t": "string"
                        },
                        "dispatcherAckId": {
                          "t": "string"
                        },
                        "dispatcherId": {
                          "t": "string"
                        },
                        "nextOwner": {
                          "t": "objet",
                          "cles": {
                            "kind": {
                              "t": "mot",
                              "v": "return_to_hub_task"
                            },
                            "ref": {
                              "t": "string"
                            }
                          }
                        },
                        "packageIds": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        }
                      }
                    }
                  ]
                },
                "manifestes": {
                  "t": "dico",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "null"
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "objet",
                          "cles": {
                            "assignmentId": {
                              "t": "string"
                            },
                            "kind": {
                              "t": "mot",
                              "v": "livraison"
                            },
                            "orderId": {
                              "t": "string"
                            },
                            "stopId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            }
                          }
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "objet",
                          "cles": {
                            "assignmentId": {
                              "t": "string"
                            },
                            "kind": {
                              "t": "mot",
                              "v": "ramassage"
                            },
                            "orderId": {
                              "t": "string"
                            },
                            "stopId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            }
                          }
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "currentStop": {
                          "t": "objet",
                          "cles": {
                            "assignmentId": {
                              "t": "string"
                            },
                            "kind": {
                              "t": "mot",
                              "v": "retour"
                            },
                            "orderId": {
                              "t": "string"
                            },
                            "stopId": {
                              "t": "string"
                            },
                            "taskId": {
                              "t": "string"
                            }
                          }
                        },
                        "custodyInventory": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "custodyReadings": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "null"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "controleRamassage": {
                                  "t": "objet",
                                  "cles": {
                                    "dwellSec": {
                                      "t": "number"
                                    },
                                    "withinTarget": {
                                      "t": "boolean"
                                    }
                                  }
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "asOf": {
                                  "t": "string"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "reading": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "id": {
                          "t": "string"
                        },
                        "orderedStops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "string"
                            }
                          ]
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "active"
                        },
                        "stops": {
                          "t": "liste",
                          "de": [
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "livraison"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "ramassage"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            },
                            {
                              "t": "objet",
                              "cles": {
                                "assignmentId": {
                                  "t": "string"
                                },
                                "kind": {
                                  "t": "mot",
                                  "v": "retour"
                                },
                                "orderId": {
                                  "t": "string"
                                },
                                "stopId": {
                                  "t": "string"
                                },
                                "taskId": {
                                  "t": "string"
                                }
                              }
                            }
                          ]
                        },
                        "version": {
                          "t": "number"
                        }
                      }
                    }
                  ]
                },
                "queued": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "admittedAt": {
                          "t": "string"
                        },
                        "colis": {
                          "t": "objet",
                          "cles": {
                            "orderIds": {
                              "t": "liste",
                              "de": [
                                {
                                  "t": "string"
                                }
                              ]
                            }
                          }
                        },
                        "location": {
                          "t": "objet",
                          "cles": {
                            "directions": {
                              "t": "string"
                            },
                            "landmark": {
                              "t": "string"
                            },
                            "maskedRelay": {
                              "t": "string"
                            },
                            "zone": {
                              "t": "string"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "admittedAt": {
                          "t": "string"
                        },
                        "location": {
                          "t": "objet",
                          "cles": {
                            "directions": {
                              "t": "string"
                            },
                            "landmark": {
                              "t": "string"
                            },
                            "maskedRelay": {
                              "t": "string"
                            },
                            "pin": {
                              "t": "objet",
                              "cles": {
                                "lat": {
                                  "t": "number"
                                },
                                "lng": {
                                  "t": "number"
                                }
                              }
                            },
                            "zone": {
                              "t": "string"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "admittedAt": {
                          "t": "string"
                        },
                        "location": {
                          "t": "objet",
                          "cles": {
                            "directions": {
                              "t": "string"
                            },
                            "landmark": {
                              "t": "string"
                            },
                            "maskedRelay": {
                              "t": "string"
                            },
                            "zone": {
                              "t": "string"
                            }
                          }
                        },
                        "orderId": {
                          "t": "string"
                        },
                        "taskId": {
                          "t": "string"
                        },
                        "window": {
                          "t": "objet",
                          "cles": {
                            "end": {
                              "t": "string"
                            },
                            "start": {
                              "t": "string"
                            }
                          }
                        }
                      }
                    }
                  ]
                },
                "riders": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "objet",
                      "cles": {
                        "assignable": {
                          "t": "boolean"
                        },
                        "certified": {
                          "t": "boolean"
                        },
                        "displayName": {
                          "t": "string"
                        },
                        "phoneAlias": {
                          "t": "string"
                        },
                        "privacyAck": {
                          "t": "objet",
                          "cles": {
                            "ackAt": {
                              "t": "string"
                            },
                            "noticeVersion": {
                              "t": "string"
                            }
                          }
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "shift": {
                          "t": "objet",
                          "cles": {
                            "confirmedBy": {
                              "t": "string"
                            },
                            "startedAt": {
                              "t": "string"
                            },
                            "status": {
                              "t": "mot",
                              "v": "on_shift"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "assignable": {
                          "t": "boolean"
                        },
                        "certified": {
                          "t": "boolean"
                        },
                        "displayName": {
                          "t": "string"
                        },
                        "phoneAlias": {
                          "t": "string"
                        },
                        "privacyAck": {
                          "t": "objet",
                          "cles": {
                            "ackAt": {
                              "t": "string"
                            },
                            "noticeVersion": {
                              "t": "string"
                            }
                          }
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "shift": {
                          "t": "objet",
                          "cles": {
                            "status": {
                              "t": "mot",
                              "v": "off_shift"
                            }
                          }
                        }
                      }
                    },
                    {
                      "t": "objet",
                      "cles": {
                        "assignable": {
                          "t": "boolean"
                        },
                        "certified": {
                          "t": "boolean"
                        },
                        "displayName": {
                          "t": "string"
                        },
                        "phoneAlias": {
                          "t": "string"
                        },
                        "riderId": {
                          "t": "string"
                        },
                        "shift": {
                          "t": "objet",
                          "cles": {
                            "status": {
                              "t": "mot",
                              "v": "off_shift"
                            }
                          }
                        }
                      }
                    }
                  ]
                }
              }
            },
            "ok": {
              "t": "mot",
              "v": true
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "sera",
    "methode": "POST",
    "chemin": "/ops/task",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "admitted": {
              "t": "boolean"
            },
            "colis": {
              "t": "objet",
              "cles": {
                "orderIds": {
                  "t": "liste",
                  "de": [
                    {
                      "t": "string"
                    }
                  ]
                }
              }
            },
            "duplicate": {
              "t": "boolean"
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "taskId": {
              "t": "string"
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "admitted": {
              "t": "boolean"
            },
            "duplicate": {
              "t": "boolean"
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "taskId": {
              "t": "string"
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "articles_malformed"
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "malformed"
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "preuve_photo_refs_malformed"
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "repere_audio_ref_malformed"
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "task_id_is_not_yours_to_choose"
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "order_already_has_task"
            },
            "status": {
              "t": "mot",
              "v": "assigned"
            },
            "taskId": {
              "t": "string"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "order_already_has_task"
            },
            "status": {
              "t": "mot",
              "v": "queued"
            },
            "taskId": {
              "t": "string"
            }
          }
        }
      },
      {
        "statut": 422,
        "corps": {
          "t": "objet",
          "cles": {
            "admitted": {
              "t": "boolean"
            },
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "colis_fournisseurs_differents"
            }
          }
        }
      },
      {
        "statut": 422,
        "corps": {
          "t": "objet",
          "cles": {
            "admitted": {
              "t": "boolean"
            },
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "colis_incomplet"
            }
          }
        }
      },
      {
        "statut": 422,
        "corps": {
          "t": "objet",
          "cles": {
            "admitted": {
              "t": "boolean"
            },
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "funding_projection_stale"
            }
          }
        }
      },
      {
        "statut": 422,
        "corps": {
          "t": "objet",
          "cles": {
            "admitted": {
              "t": "boolean"
            },
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "not_funded_for_mode"
            }
          }
        }
      },
      {
        "statut": 422,
        "corps": {
          "t": "objet",
          "cles": {
            "admitted": {
              "t": "boolean"
            },
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "order_cancelled"
            }
          }
        }
      },
      {
        "statut": 422,
        "corps": {
          "t": "objet",
          "cles": {
            "admitted": {
              "t": "boolean"
            },
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "readiness_projection_stale"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "sera",
    "methode": "POST",
    "chemin": "/ops/order/retirer",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": true
            },
            "removed": {
              "t": "objet",
              "cles": {
                "assignments": {
                  "t": "number"
                },
                "briefs": {
                  "t": "number"
                },
                "codesVerification": {
                  "t": "number"
                },
                "custodyOutbox": {
                  "t": "number"
                },
                "funding": {
                  "t": "number"
                },
                "leases": {
                  "t": "number"
                },
                "ramassage": {
                  "t": "number"
                },
                "readiness": {
                  "t": "number"
                },
                "tasks": {
                  "t": "number"
                }
              }
            },
            "status": {
              "t": "mot",
              "v": "retire"
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": true
            },
            "status": {
              "t": "mot",
              "v": "inconnu"
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "malformed"
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "orderIds": {
              "t": "liste",
              "de": [
                {
                  "t": "string"
                }
              ]
            },
            "reason": {
              "t": "mot",
              "v": "colis_en_course"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "orderIds": {
              "t": "liste",
              "de": [
                {
                  "t": "string"
                }
              ]
            },
            "reason": {
              "t": "mot",
              "v": "commande_payee_en_cours"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "orderIds": {
              "t": "liste",
              "de": [
                {
                  "t": "string"
                }
              ]
            },
            "reason": {
              "t": "mot",
              "v": "custody_begun"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "orderIds": {
              "t": "liste",
              "de": [
                {
                  "t": "string"
                }
              ]
            },
            "reason": {
              "t": "mot",
              "v": "pickup_verified_not_sealed"
            }
          }
        }
      },
      {
        "statut": 503,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "custody_unverifiable"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "sera",
    "methode": "GET",
    "chemin": "/ops/riders",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": true
            },
            "riders": {
              "t": "liste",
              "de": [
                {
                  "t": "objet",
                  "cles": {
                    "assignable": {
                      "t": "boolean"
                    },
                    "certified": {
                      "t": "boolean"
                    },
                    "displayName": {
                      "t": "string"
                    },
                    "phoneAlias": {
                      "t": "string"
                    },
                    "privacyAck": {
                      "t": "objet",
                      "cles": {
                        "ackAt": {
                          "t": "string"
                        },
                        "noticeVersion": {
                          "t": "string"
                        }
                      }
                    },
                    "riderId": {
                      "t": "string"
                    },
                    "shift": {
                      "t": "objet",
                      "cles": {
                        "confirmedBy": {
                          "t": "string"
                        },
                        "startedAt": {
                          "t": "string"
                        },
                        "status": {
                          "t": "mot",
                          "v": "on_shift"
                        }
                      }
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "assignable": {
                      "t": "boolean"
                    },
                    "certified": {
                      "t": "boolean"
                    },
                    "displayName": {
                      "t": "string"
                    },
                    "phoneAlias": {
                      "t": "string"
                    },
                    "privacyAck": {
                      "t": "objet",
                      "cles": {
                        "ackAt": {
                          "t": "string"
                        },
                        "noticeVersion": {
                          "t": "string"
                        }
                      }
                    },
                    "riderId": {
                      "t": "string"
                    },
                    "shift": {
                      "t": "objet",
                      "cles": {
                        "status": {
                          "t": "mot",
                          "v": "off_shift"
                        }
                      }
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "assignable": {
                      "t": "boolean"
                    },
                    "certified": {
                      "t": "boolean"
                    },
                    "displayName": {
                      "t": "string"
                    },
                    "phoneAlias": {
                      "t": "string"
                    },
                    "riderId": {
                      "t": "string"
                    },
                    "shift": {
                      "t": "objet",
                      "cles": {
                        "status": {
                          "t": "mot",
                          "v": "off_shift"
                        }
                      }
                    }
                  }
                }
              ]
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "sera",
    "methode": "GET",
    "chemin": "/ops/rider-codes",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "codes": {
              "t": "liste",
              "de": [
                {
                  "t": "objet",
                  "cles": {
                    "mintedAt": {
                      "t": "string"
                    },
                    "revelable": {
                      "t": "boolean"
                    },
                    "riderId": {
                      "t": "string"
                    }
                  }
                }
              ]
            },
            "ok": {
              "t": "mot",
              "v": true
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "sera",
    "methode": "POST",
    "chemin": "/ops/riders/remove",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "codeRevoked": {
              "t": "boolean"
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "status": {
              "t": "mot",
              "v": "removed"
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "malformed"
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      },
      {
        "statut": 404,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "unknown_rider"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "rider_carrying"
            }
          }
        }
      },
      {
        "statut": 428,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "custody_bound_not_asserted"
            }
          }
        }
      },
      {
        "statut": 503,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "custody_unverifiable"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "sera",
    "methode": "POST",
    "chemin": "/ops/assignment/take-back",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "assignment": {
              "t": "objet",
              "cles": {
                "assignmentId": {
                  "t": "string"
                },
                "orderId": {
                  "t": "string"
                },
                "riderId": {
                  "t": "string"
                },
                "status": {
                  "t": "mot",
                  "v": "taken_back_by_dispatch"
                },
                "takenBackAt": {
                  "t": "string"
                },
                "takenBackBy": {
                  "t": "string"
                },
                "taskId": {
                  "t": "string"
                }
              }
            },
            "duplicate": {
              "t": "boolean"
            },
            "leaseReleased": {
              "t": "boolean"
            },
            "ok": {
              "t": "mot",
              "v": true
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "malformed"
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      },
      {
        "statut": 404,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "unknown_assignment"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "orderIds": {
              "t": "liste",
              "de": [
                {
                  "t": "string"
                }
              ]
            },
            "reason": {
              "t": "mot",
              "v": "custody_begun"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "orderIds": {
              "t": "liste",
              "de": [
                {
                  "t": "string"
                }
              ]
            },
            "reason": {
              "t": "mot",
              "v": "pickup_verified_not_sealed"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "not_active"
            }
          }
        }
      },
      {
        "statut": 428,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "custody_bound_not_asserted"
            }
          }
        }
      },
      {
        "statut": 503,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "custody_unverifiable"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "sera",
    "methode": "POST",
    "chemin": "/ops/course/coursier-absent",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "duplicate": {
              "t": "boolean"
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "orderIds": {
              "t": "liste",
              "de": [
                {
                  "t": "string"
                }
              ]
            },
            "status": {
              "t": "mot",
              "v": "annule"
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": true
            },
            "orderIds": {
              "t": "liste",
              "de": [
                {
                  "t": "string"
                }
              ]
            },
            "status": {
              "t": "mot",
              "v": "annule"
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "malformed"
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "orderIds": {
              "t": "liste",
              "de": [
                {
                  "t": "string"
                }
              ]
            },
            "reason": {
              "t": "mot",
              "v": "custody_begun"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "pickup_not_verified"
            }
          }
        }
      },
      {
        "statut": 503,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "custody_non_relie"
            }
          }
        }
      },
      {
        "statut": 503,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "custody_unreachable"
            }
          }
        }
      },
      {
        "statut": 503,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "custody_unverifiable"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "sera",
    "methode": "POST",
    "chemin": "/ops/assign",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "assignment": {
              "t": "objet",
              "cles": {
                "ackDeadline": {
                  "t": "string"
                },
                "assignedAt": {
                  "t": "string"
                },
                "assignmentId": {
                  "t": "string"
                },
                "correlationId": {
                  "t": "string"
                },
                "dispatcherId": {
                  "t": "string"
                },
                "lease": {
                  "t": "objet",
                  "cles": {
                    "riderId": {
                      "t": "string"
                    },
                    "taskId": {
                      "t": "string"
                    },
                    "version": {
                      "t": "number"
                    }
                  }
                },
                "orderId": {
                  "t": "string"
                },
                "riderId": {
                  "t": "string"
                },
                "status": {
                  "t": "mot",
                  "v": "active_unacknowledged"
                },
                "taskId": {
                  "t": "string"
                }
              }
            },
            "duplicate": {
              "t": "boolean"
            },
            "lease": {
              "t": "objet",
              "cles": {
                "correlationId": {
                  "t": "string"
                },
                "eligibilityCheckedAt": {
                  "t": "string"
                },
                "expiresAt": {
                  "t": "string"
                },
                "grantedAt": {
                  "t": "string"
                },
                "riderId": {
                  "t": "string"
                },
                "status": {
                  "t": "mot",
                  "v": "active"
                },
                "taskId": {
                  "t": "string"
                },
                "version": {
                  "t": "number"
                }
              }
            },
            "ok": {
              "t": "mot",
              "v": true
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "malformed"
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "orderIds": {
              "t": "liste",
              "de": [
                {
                  "t": "string"
                }
              ]
            },
            "reason": {
              "t": "mot",
              "v": "custody_begun"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "orderIds": {
              "t": "liste",
              "de": [
                {
                  "t": "string"
                }
              ]
            },
            "reason": {
              "t": "mot",
              "v": "pickup_verified_not_sealed"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "orderIds": {
              "t": "liste",
              "de": [
                {
                  "t": "string"
                }
              ]
            },
            "reason": {
              "t": "mot",
              "v": "rider_excluded_for_supplier"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "eligibility_not_attested"
            },
            "stage": {
              "t": "string"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "rider_already_has_active_assignment"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "rider_already_leased"
            },
            "stage": {
              "t": "string"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "sera",
    "methode": "POST",
    "chemin": "/ops/rider-code/mint",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "code": {
              "t": "string"
            },
            "mintedAt": {
              "t": "string"
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "riderId": {
              "t": "string"
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "malformed"
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      },
      {
        "statut": 404,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "unknown_rider"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "rider_carrying"
            }
          }
        }
      },
      {
        "statut": 503,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "custody_unverifiable"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "sera",
    "methode": "POST",
    "chemin": "/ops/rider-code/revoke",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": true
            },
            "status": {
              "t": "mot",
              "v": "revoked"
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "malformed"
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "rider_carrying"
            }
          }
        }
      },
      {
        "statut": 503,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "custody_unverifiable"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "sera",
    "methode": "POST",
    "chemin": "/ops/riders",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": true
            },
            "rider": {
              "t": "objet",
              "cles": {
                "certified": {
                  "t": "boolean"
                },
                "displayName": {
                  "t": "string"
                },
                "phoneAlias": {
                  "t": "string"
                },
                "riderId": {
                  "t": "string"
                }
              }
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "malformed"
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "already_registered"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "rider_id_retired"
            }
          }
        }
      },
      {
        "statut": 500,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "persist_failed"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "sera",
    "methode": "GET",
    "chemin": "/ops/riders/exclusions",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "exclusions": {
              "t": "liste",
              "de": [
                {
                  "t": "objet",
                  "cles": {
                    "at": {
                      "t": "string"
                    },
                    "riderId": {
                      "t": "string"
                    },
                    "supplierId": {
                      "t": "string"
                    }
                  }
                }
              ]
            },
            "ok": {
              "t": "mot",
              "v": true
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "sera",
    "methode": "POST",
    "chemin": "/ops/riders/exclusions",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "at": {
              "t": "string"
            },
            "duplicate": {
              "t": "boolean"
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "riderId": {
              "t": "string"
            },
            "status": {
              "t": "mot",
              "v": "exclu"
            },
            "supplierId": {
              "t": "string"
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "duplicate": {
              "t": "boolean"
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "riderId": {
              "t": "string"
            },
            "status": {
              "t": "mot",
              "v": "retire"
            },
            "supplierId": {
              "t": "string"
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "malformed"
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      },
      {
        "statut": 404,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "unknown_rider"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "sera",
    "methode": "GET",
    "chemin": "/ops/alertes",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "alertes": {
              "t": "liste",
              "de": [
                {
                  "t": "objet",
                  "cles": {
                    "detail": {
                      "t": "string"
                    },
                    "id": {
                      "t": "string"
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "packageId": {
                      "t": "string"
                    },
                    "scenario": {
                      "t": "string"
                    },
                    "since": {
                      "t": "string"
                    },
                    "taskId": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "id": {
                      "t": "string"
                    },
                    "message": {
                      "t": "string"
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "scenario": {
                      "t": "string"
                    },
                    "since": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "id": {
                      "t": "string"
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "orderIds": {
                      "t": "liste",
                      "de": [
                        {
                          "t": "string"
                        }
                      ]
                    },
                    "packageId": {
                      "t": "string"
                    },
                    "scenario": {
                      "t": "string"
                    },
                    "since": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "id": {
                      "t": "string"
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "scenario": {
                      "t": "string"
                    },
                    "since": {
                      "t": "string"
                    },
                    "taskId": {
                      "t": "string"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "id": {
                      "t": "string"
                    },
                    "orderId": {
                      "t": "string"
                    },
                    "scenario": {
                      "t": "string"
                    },
                    "since": {
                      "t": "string"
                    }
                  }
                }
              ]
            },
            "ok": {
              "t": "mot",
              "v": true
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "sera",
    "methode": "POST",
    "chemin": "/ops/alertes/ack",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "alerte": {
              "t": "objet",
              "cles": {
                "acknowledgedAt": {
                  "t": "string"
                },
                "acknowledgedBy": {
                  "t": "string"
                },
                "detail": {
                  "t": "string"
                },
                "id": {
                  "t": "string"
                },
                "orderId": {
                  "t": "string"
                },
                "packageId": {
                  "t": "string"
                },
                "scenario": {
                  "t": "string"
                },
                "since": {
                  "t": "string"
                },
                "taskId": {
                  "t": "string"
                }
              }
            },
            "duplicate": {
              "t": "boolean"
            },
            "ok": {
              "t": "mot",
              "v": true
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "alerte": {
              "t": "objet",
              "cles": {
                "acknowledgedAt": {
                  "t": "string"
                },
                "acknowledgedBy": {
                  "t": "string"
                },
                "id": {
                  "t": "string"
                },
                "message": {
                  "t": "string"
                },
                "orderId": {
                  "t": "string"
                },
                "scenario": {
                  "t": "string"
                },
                "since": {
                  "t": "string"
                }
              }
            },
            "duplicate": {
              "t": "boolean"
            },
            "ok": {
              "t": "mot",
              "v": true
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "alerte": {
              "t": "objet",
              "cles": {
                "acknowledgedAt": {
                  "t": "string"
                },
                "acknowledgedBy": {
                  "t": "string"
                },
                "id": {
                  "t": "string"
                },
                "orderId": {
                  "t": "string"
                },
                "scenario": {
                  "t": "string"
                },
                "since": {
                  "t": "string"
                },
                "taskId": {
                  "t": "string"
                }
              }
            },
            "duplicate": {
              "t": "boolean"
            },
            "ok": {
              "t": "mot",
              "v": true
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "alerte": {
              "t": "objet",
              "cles": {
                "acknowledgedAt": {
                  "t": "string"
                },
                "acknowledgedBy": {
                  "t": "string"
                },
                "id": {
                  "t": "string"
                },
                "orderId": {
                  "t": "string"
                },
                "scenario": {
                  "t": "string"
                },
                "since": {
                  "t": "string"
                }
              }
            },
            "duplicate": {
              "t": "boolean"
            },
            "ok": {
              "t": "mot",
              "v": true
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "malformed"
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      },
      {
        "statut": 404,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "alerte_inconnue"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "sera",
    "methode": "GET",
    "chemin": "/ops/sos",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "incidents": {
              "t": "liste",
              "de": [
                {
                  "t": "objet",
                  "cles": {
                    "ackSeconds": {
                      "t": "null"
                    },
                    "acknowledgedAt": {
                      "t": "null"
                    },
                    "acknowledgedBy": {
                      "t": "null"
                    },
                    "activeCourseId": {
                      "t": "null"
                    },
                    "commandId": {
                      "t": "string"
                    },
                    "hours": {
                      "t": "string"
                    },
                    "onShift": {
                      "t": "boolean"
                    },
                    "raisedAt": {
                      "t": "string"
                    },
                    "receivedAt": {
                      "t": "string"
                    },
                    "riderId": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "open"
                    },
                    "unnamed": {
                      "t": "boolean"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "ackSeconds": {
                      "t": "null"
                    },
                    "acknowledgedAt": {
                      "t": "null"
                    },
                    "acknowledgedBy": {
                      "t": "null"
                    },
                    "activeCourseId": {
                      "t": "null"
                    },
                    "commandId": {
                      "t": "string"
                    },
                    "hours": {
                      "t": "string"
                    },
                    "onShift": {
                      "t": "boolean"
                    },
                    "raisedAt": {
                      "t": "string"
                    },
                    "receivedAt": {
                      "t": "string"
                    },
                    "riderId": {
                      "t": "string"
                    },
                    "state": {
                      "t": "mot",
                      "v": "open"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "ackSeconds": {
                      "t": "null"
                    },
                    "acknowledgedAt": {
                      "t": "null"
                    },
                    "acknowledgedBy": {
                      "t": "null"
                    },
                    "activeCourseId": {
                      "t": "string"
                    },
                    "commandId": {
                      "t": "string"
                    },
                    "hours": {
                      "t": "string"
                    },
                    "onShift": {
                      "t": "boolean"
                    },
                    "raisedAt": {
                      "t": "string"
                    },
                    "receivedAt": {
                      "t": "string"
                    },
                    "riderId": {
                      "t": "string"
                    },
                    "state": {
                      "t": "mot",
                      "v": "open"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "ackSeconds": {
                      "t": "number"
                    },
                    "acknowledgedAt": {
                      "t": "string"
                    },
                    "acknowledgedBy": {
                      "t": "string"
                    },
                    "activeCourseId": {
                      "t": "null"
                    },
                    "commandId": {
                      "t": "string"
                    },
                    "fausseAlerte": {
                      "t": "boolean"
                    },
                    "hours": {
                      "t": "string"
                    },
                    "onShift": {
                      "t": "boolean"
                    },
                    "raisedAt": {
                      "t": "string"
                    },
                    "receivedAt": {
                      "t": "string"
                    },
                    "riderId": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "acknowledged"
                    },
                    "unnamed": {
                      "t": "boolean"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "ackSeconds": {
                      "t": "number"
                    },
                    "acknowledgedAt": {
                      "t": "string"
                    },
                    "acknowledgedBy": {
                      "t": "string"
                    },
                    "activeCourseId": {
                      "t": "null"
                    },
                    "commandId": {
                      "t": "string"
                    },
                    "hours": {
                      "t": "string"
                    },
                    "onShift": {
                      "t": "boolean"
                    },
                    "raisedAt": {
                      "t": "string"
                    },
                    "receivedAt": {
                      "t": "string"
                    },
                    "riderId": {
                      "t": "null"
                    },
                    "state": {
                      "t": "mot",
                      "v": "acknowledged"
                    },
                    "unnamed": {
                      "t": "boolean"
                    }
                  }
                },
                {
                  "t": "objet",
                  "cles": {
                    "ackSeconds": {
                      "t": "number"
                    },
                    "acknowledgedAt": {
                      "t": "string"
                    },
                    "acknowledgedBy": {
                      "t": "string"
                    },
                    "activeCourseId": {
                      "t": "null"
                    },
                    "commandId": {
                      "t": "string"
                    },
                    "hours": {
                      "t": "string"
                    },
                    "onShift": {
                      "t": "boolean"
                    },
                    "raisedAt": {
                      "t": "string"
                    },
                    "receivedAt": {
                      "t": "string"
                    },
                    "riderId": {
                      "t": "string"
                    },
                    "state": {
                      "t": "mot",
                      "v": "acknowledged"
                    }
                  }
                }
              ]
            },
            "ok": {
              "t": "mot",
              "v": true
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "sera",
    "methode": "POST",
    "chemin": "/ops/sos/ack",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "ackSeconds": {
              "t": "number"
            },
            "duplicate": {
              "t": "boolean"
            },
            "event": {
              "t": "string"
            },
            "incident": {
              "t": "objet",
              "cles": {
                "acknowledgedAt": {
                  "t": "string"
                },
                "acknowledgedBy": {
                  "t": "string"
                },
                "activeCourseId": {
                  "t": "null"
                },
                "commandId": {
                  "t": "string"
                },
                "hours": {
                  "t": "string"
                },
                "onShift": {
                  "t": "boolean"
                },
                "raisedAt": {
                  "t": "string"
                },
                "receivedAt": {
                  "t": "string"
                },
                "riderId": {
                  "t": "null"
                },
                "state": {
                  "t": "mot",
                  "v": "acknowledged"
                },
                "unnamed": {
                  "t": "boolean"
                }
              }
            },
            "ok": {
              "t": "mot",
              "v": true
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "ackSeconds": {
              "t": "number"
            },
            "duplicate": {
              "t": "boolean"
            },
            "event": {
              "t": "string"
            },
            "incident": {
              "t": "objet",
              "cles": {
                "acknowledgedAt": {
                  "t": "string"
                },
                "acknowledgedBy": {
                  "t": "string"
                },
                "activeCourseId": {
                  "t": "null"
                },
                "commandId": {
                  "t": "string"
                },
                "hours": {
                  "t": "string"
                },
                "onShift": {
                  "t": "boolean"
                },
                "raisedAt": {
                  "t": "string"
                },
                "receivedAt": {
                  "t": "string"
                },
                "riderId": {
                  "t": "string"
                },
                "state": {
                  "t": "mot",
                  "v": "acknowledged"
                }
              }
            },
            "ok": {
              "t": "mot",
              "v": true
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "malformed"
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      },
      {
        "statut": 404,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "unknown_incident"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "sera",
    "methode": "POST",
    "chemin": "/ops/sos/fausse-alerte",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "ackSeconds": {
              "t": "number"
            },
            "duplicate": {
              "t": "boolean"
            },
            "event": {
              "t": "string"
            },
            "incident": {
              "t": "objet",
              "cles": {
                "acknowledgedAt": {
                  "t": "string"
                },
                "acknowledgedBy": {
                  "t": "string"
                },
                "activeCourseId": {
                  "t": "null"
                },
                "commandId": {
                  "t": "string"
                },
                "fausseAlerte": {
                  "t": "boolean"
                },
                "hours": {
                  "t": "string"
                },
                "onShift": {
                  "t": "boolean"
                },
                "raisedAt": {
                  "t": "string"
                },
                "receivedAt": {
                  "t": "string"
                },
                "riderId": {
                  "t": "null"
                },
                "state": {
                  "t": "mot",
                  "v": "acknowledged"
                },
                "unnamed": {
                  "t": "boolean"
                }
              }
            },
            "ok": {
              "t": "mot",
              "v": true
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "malformed"
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      },
      {
        "statut": 404,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "unknown_incident"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "sera",
    "methode": "POST",
    "chemin": "/ops/colis/perdu",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": true
            },
            "status": {
              "t": "mot",
              "v": "declare"
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": true
            },
            "status": {
              "t": "mot",
              "v": "deja_declare"
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "malformed"
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "montants_incomplets"
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "orderIds": {
              "t": "liste",
              "de": [
                {
                  "t": "string"
                }
              ]
            },
            "reason": {
              "t": "mot",
              "v": "pas_chez_le_livreur"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "no_active_course"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "pas_chez_le_livreur"
            }
          }
        }
      },
      {
        "statut": 503,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "custody_unreachable"
            }
          }
        }
      },
      {
        "statut": 503,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "custody_unverifiable"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "sera",
    "methode": "POST",
    "chemin": "/ops/remise/debloquer",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": true
            },
            "status": {
              "t": "mot",
              "v": "debloque"
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": true
            },
            "status": {
              "t": "mot",
              "v": "pas_bloque"
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "malformed"
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "no_active_course"
            }
          }
        }
      },
      {
        "statut": 503,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "custody_unreachable"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "sera",
    "methode": "POST",
    "chemin": "/ops/reprogrammer",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "duplicate": {
              "t": "boolean"
            },
            "fenetre": {
              "t": "objet",
              "cles": {
                "end": {
                  "t": "string"
                },
                "start": {
                  "t": "string"
                }
              }
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "passage": {
              "t": "number"
            },
            "priorTaskIds": {
              "t": "liste",
              "de": [
                {
                  "t": "string"
                }
              ]
            },
            "taskId": {
              "t": "string"
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "duplicate": {
              "t": "boolean"
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "passage": {
              "t": "number"
            },
            "priorTaskIds": {
              "t": "liste",
              "de": [
                {
                  "t": "string"
                }
              ]
            },
            "taskId": {
              "t": "string"
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "fenetre_invalide"
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "fenetre_passee"
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "malformed"
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "colis_en_retour"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "course_non_acceptee"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "no_active_course"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "order_not_rescheduled"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "sera",
    "methode": "POST",
    "chemin": "/ops/retour/decider",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "decideAt": {
              "t": "string"
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "outcome": {
              "t": "objet",
              "cles": {
                "attempt": {
                  "t": "objet",
                  "cles": {
                    "at": {
                      "t": "string"
                    },
                    "number": {
                      "t": "number"
                    }
                  }
                },
                "family": {
                  "t": "string"
                },
                "faultClass": {
                  "t": "string"
                },
                "humanReasonRef": {
                  "t": "string"
                },
                "orderId": {
                  "t": "string"
                },
                "reasonCode": {
                  "t": "string"
                },
                "taskId": {
                  "t": "string"
                }
              }
            },
            "renvoyes": {
              "t": "liste",
              "de": [
                {
                  "t": "string"
                }
              ]
            },
            "status": {
              "t": "mot",
              "v": "retour_decide"
            },
            "termines": {
              "t": "liste",
              "de": [
                {
                  "t": "objet",
                  "cles": {
                    "fin": {
                      "t": "string"
                    },
                    "orderId": {
                      "t": "string"
                    }
                  }
                }
              ]
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "decideAt": {
              "t": "string"
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "outcome": {
              "t": "objet",
              "cles": {
                "attempt": {
                  "t": "objet",
                  "cles": {
                    "at": {
                      "t": "string"
                    },
                    "number": {
                      "t": "number"
                    }
                  }
                },
                "family": {
                  "t": "string"
                },
                "faultClass": {
                  "t": "string"
                },
                "humanReasonRef": {
                  "t": "string"
                },
                "orderId": {
                  "t": "string"
                },
                "reasonCode": {
                  "t": "string"
                },
                "taskId": {
                  "t": "string"
                }
              }
            },
            "status": {
              "t": "mot",
              "v": "retour_decide"
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "decideAt": {
              "t": "string"
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "status": {
              "t": "mot",
              "v": "deja_decide"
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "malformed"
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "course_non_acceptee"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "course_non_reprogrammee"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "no_active_course"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "retour_deja_ouvert"
            }
          }
        }
      },
      {
        "statut": 503,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "custody_unreachable"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "sera",
    "methode": "POST",
    "chemin": "/ops/shift/exception",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "at": {
              "t": "string"
            },
            "nextOwner": {
              "t": "objet",
              "cles": {
                "kind": {
                  "t": "mot",
                  "v": "reassignment"
                },
                "ref": {
                  "t": "string"
                }
              }
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "packageIds": {
              "t": "liste",
              "de": [
                {
                  "t": "string"
                }
              ]
            },
            "status": {
              "t": "mot",
              "v": "autorisee"
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "at": {
              "t": "string"
            },
            "nextOwner": {
              "t": "objet",
              "cles": {
                "kind": {
                  "t": "mot",
                  "v": "return_to_hub_task"
                },
                "ref": {
                  "t": "string"
                }
              }
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "packageIds": {
              "t": "liste",
              "de": [
                {
                  "t": "string"
                }
              ]
            },
            "status": {
              "t": "mot",
              "v": "autorisee"
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "at": {
              "t": "string"
            },
            "nextOwner": {
              "t": "objet",
              "cles": {
                "kind": {
                  "t": "mot",
                  "v": "return_to_hub_task"
                },
                "ref": {
                  "t": "string"
                }
              }
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "packageIds": {
              "t": "liste",
              "de": [
                {
                  "t": "string"
                }
              ]
            },
            "status": {
              "t": "mot",
              "v": "deja_autorisee"
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "malformed"
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      },
      {
        "statut": 404,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "unknown_rider"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "rider_not_carrying"
            }
          }
        }
      },
      {
        "statut": 503,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "custody_unverifiable"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "shop-plus",
    "methode": "POST",
    "chemin": "/checkout/dispatch/:orderId/refusal/cancel",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "cancelled": {
              "t": "string"
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "orderId": {
              "t": "string"
            },
            "record": {
              "t": "objet",
              "cles": {
                "buyerRefusalCount": {
                  "t": "number"
                },
                "buyerRiskState": {
                  "t": "string"
                },
                "prepayOnlyUntil": {
                  "t": "string"
                },
                "reason": {
                  "t": "mot",
                  "v": "insufficient_balance"
                },
                "requiredDeposit": {
                  "t": "number"
                },
                "state": {
                  "t": "mot",
                  "v": "allowed"
                }
              }
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "cancelled": {
              "t": "string"
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "orderId": {
              "t": "string"
            },
            "record": {
              "t": "objet",
              "cles": {
                "buyerRefusalCount": {
                  "t": "number"
                },
                "buyerRiskState": {
                  "t": "string"
                },
                "reason": {
                  "t": "mot",
                  "v": "change_of_mind"
                },
                "requiredDeposit": {
                  "t": "number"
                },
                "state": {
                  "t": "mot",
                  "v": "allowed"
                }
              }
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "cancelled": {
              "t": "string"
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "orderId": {
              "t": "string"
            },
            "record": {
              "t": "objet",
              "cles": {
                "buyerRefusalCount": {
                  "t": "number"
                },
                "buyerRiskState": {
                  "t": "string"
                },
                "reason": {
                  "t": "mot",
                  "v": "honest_absence"
                },
                "requiredDeposit": {
                  "t": "number"
                },
                "state": {
                  "t": "mot",
                  "v": "allowed"
                }
              }
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "cancelled": {
              "t": "string"
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "orderId": {
              "t": "string"
            },
            "record": {
              "t": "objet",
              "cles": {
                "buyerRefusalCount": {
                  "t": "number"
                },
                "buyerRiskState": {
                  "t": "string"
                },
                "requiredDeposit": {
                  "t": "number"
                },
                "state": {
                  "t": "mot",
                  "v": "allowed"
                }
              }
            },
            "replay": {
              "t": "boolean"
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "cancelled": {
              "t": "string"
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "orderId": {
              "t": "string"
            },
            "record": {
              "t": "objet",
              "cles": {
                "buyerRefusalCount": {
                  "t": "number"
                },
                "buyerRiskState": {
                  "t": "string"
                },
                "requiredDeposit": {
                  "t": "number"
                },
                "state": {
                  "t": "mot",
                  "v": "allowed"
                }
              }
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "field": {
              "t": "mot",
              "v": "reason"
            },
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "unknown_field"
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      },
      {
        "statut": 404,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "not_found"
            }
          }
        }
      },
      {
        "statut": 404,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "nothing_recorded"
            }
          }
        }
      },
      {
        "statut": 503,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "ladder_unavailable"
            }
          }
        }
      }
    ]
  },
  {
    "producteur": "shop-plus",
    "methode": "POST",
    "chemin": "/fulfillment/progress",
    "formes": [
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "at": {
              "t": "string"
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "status": {
              "t": "mot",
              "v": "already_recorded"
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "at": {
              "t": "string"
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "status": {
              "t": "mot",
              "v": "recorded"
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "obligations": {
              "t": "number"
            },
            "ok": {
              "t": "mot",
              "v": true
            },
            "status": {
              "t": "mot",
              "v": "recorded"
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": true
            },
            "status": {
              "t": "mot",
              "v": "duplicate"
            }
          }
        }
      },
      {
        "statut": 200,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": true
            },
            "status": {
              "t": "mot",
              "v": "recorded"
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "field": {
              "t": "mot",
              "v": "payload.champ_en_trop"
            },
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "event_not_canonical"
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "field": {
              "t": "mot",
              "v": "payload.quoi"
            },
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "event_not_canonical"
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "field": {
              "t": "mot",
              "v": "payload.task_id"
            },
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "event_not_canonical"
            }
          }
        }
      },
      {
        "statut": 400,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "event_not_canonical"
            }
          }
        }
      },
      {
        "statut": 401,
        "corps": {
          "t": "objet",
          "cles": {
            "error": {
              "t": "mot",
              "v": "unauthorized"
            }
          }
        }
      },
      {
        "statut": 403,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "wrong_writer"
            }
          }
        }
      },
      {
        "statut": 404,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "unknown_order"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "eligibility_after_refund"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "eligibility_before_funded_legs"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "out_of_order"
            }
          }
        }
      },
      {
        "statut": 409,
        "corps": {
          "t": "objet",
          "cles": {
            "ok": {
              "t": "mot",
              "v": false
            },
            "reason": {
              "t": "mot",
              "v": "wrong_correlation"
            }
          }
        }
      }
    ]
  }
];
