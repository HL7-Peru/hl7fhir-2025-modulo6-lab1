https://hapi.fhir.org/baseR5/Procedure/_history



    "resourceType": "Bundle",
    "id": "b3dcd143-6e77-4098-982b-96934133a38b",
    "meta": {
        "lastUpdated": "2025-09-12T22:24:14.891+00:00"
    },
    "type": "history",
    "total": 381,
    "link": [
        {
            "relation": "self",
            "url": "https://hapi.fhir.org/baseR5/Procedure/_history"
        },
        {
            "relation": "next",
            "url": "https://hapi.fhir.org/baseR5/Procedure/_history?_count=20&_offset=20"
        }
    ],
    "entry": [
        {
            "fullUrl": "https://hapi.fhir.org/baseR5/Procedure/809874",
            "request": {
                "method": "DELETE",
                "url": "Procedure/809874/_history/3"
            },
            "response": {
                "status": "200 OK",
                "etag": "W/\"3\""
            }
        },
        {
            "fullUrl": "https://hapi.fhir.org/baseR5/Procedure/809874",
            "resource": {
                "resourceType": "Procedure",
                "id": "809874",
                "meta": {
                    "versionId": "2",
                    "lastUpdated": "2025-09-12T22:20:42.298+00:00",
                    "source": "#7liblpt0npntyePu"
                },
                "status": "completed",
                "code": {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "55162003",
                            "display": "Extracción de diente (procedimiento)"
                        }
                    ],
                    "text": "Exodoncia"
                },
                "subject": {
                    "reference": "Patient/example"
                },
                "note": [
                    {
                        "text": "Exodoncia de la pieza 1.6"
                    }
                ]
            },
            "request": {
                "method": "PUT",
                "url": "Procedure/809874/_history/2"
            },
            "response": {
                "status": "200 OK",
                "etag": "W/\"2\""
            }
        },
        {
            "fullUrl": "https://hapi.fhir.org/baseR5/Procedure/809874",
            "resource": {
                "resourceType": "Procedure",
                "id": "809874",
                "meta": {
                    "versionId": "1",
                    "lastUpdated": "2025-09-12T22:16:06.356+00:00",
                    "source": "#Kj5RnfN8gfqPC8Fq"
                },
                "status": "completed",
                "code": {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "55162003",
                            "display": "Extracción de diente (procedimiento)"
                        }
                    ],
                    "text": "Exodoncia"
                },
                "subject": {
                    "reference": "Patient/example"
                },
                "note": [
                    {
                        "text": "Exodoncia de paciente en clínica universitaria"
                    }
                ]
            },
            "request": {
                "method": "POST",
                "url": "Procedure/809874/_history/1"
            },
            "response": {
                "status": "201 Created",
                "etag": "W/\"1\""
            }
        },
        {
            "fullUrl": "https://hapi.fhir.org/baseR5/Procedure/809869",
            "resource": {
                "resourceType": "Procedure",
                "id": "809869",
                "meta": {
                    "versionId": "2",
                    "lastUpdated": "2025-09-12T22:05:31.021+00:00",
                    "source": "#wXKwOfKkEkWWMkcj"
                },
                "status": "completed",
                "code": {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "55162003",
                            "display": "Extracción de diente (procedimiento)"
                        }
                    ],
                    "text": "Exodoncia"
                },
                "subject": {
                    "reference": "Patient/example"
                },
                "note": [
                    {
                        "text": "Exodoncia de la pieza 1.6"
                    }
                ]
            },
            "request": {
                "method": "PUT",
                "url": "Procedure/809869/_history/2"
            },
            "response": {
                "status": "200 OK",
                "etag": "W/\"2\""
            }
        },
        {
            "fullUrl": "https://hapi.fhir.org/baseR5/Procedure/809869",
            "resource": {
                "resourceType": "Procedure",
                "id": "809869",
                "meta": {
                    "versionId": "1",
                    "lastUpdated": "2025-09-12T22:01:54.721+00:00",
                    "source": "#JEzA4DVrQI2ZwwsM"
                },
                "status": "completed",
                "code": {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "55162003",
                            "display": "Extracción de diente (procedimiento)"
                        }
                    ],
                    "text": "Exodoncia"
                },
                "subject": {
                    "reference": "Patient/example"
                },
                "note": [
                    {
                        "text": "Exodoncia de paciente en clínica universitaria"
                    }
                ]
            },
            "request": {
                "method": "POST",
                "url": "Procedure/809869/_history/1"
            },
            "response": {
                "status": "201 Created",
                "etag": "W/\"1\""
            }
        },
        {
            "fullUrl": "https://hapi.fhir.org/baseR5/Procedure/809857",
            "resource": {
                "resourceType": "Procedure",
                "id": "809857",
                "meta": {
                    "versionId": "1",
                    "lastUpdated": "2025-09-12T13:57:29.441+00:00",
                    "source": "#PAiJPCqNQUfTnUyx",
                    "profile": [
                        "http://example.org/fhir/StructureDefinition/ProcedureDentalClinico"
                    ]
                },
                "text": {
                    "status": "generated",
                    "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">Exodoncia en paciente pediátrico (pieza dental 36, realizada por la Dra. Ana López)</div>"
                },
                "identifier": [
                    {
                        "system": "http://clinicadental.example.org/procedures",
                        "value": "EXO-20250911-0001"
                    }
                ],
                "status": "completed",
                "statusReason": {
                    "text": "Procedimiento exitoso sin complicaciones"
                },
                "category": [
                    {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/procedure-category",
                                "code": "surgical",
                                "display": "Surgical"
                            }
                        ],
                        "text": "Odontología"
                    }
                ],
                "code": {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "80146002",
                            "display": "Tooth extraction"
                        },
                        {
                            "system": "http://example.org/fhir/CodeSystem/procedimientosDentales",
                            "code": "EXO-01",
                            "display": "Exodoncia"
                        }
                    ],
                    "text": "Exodoncia (extracción dental)"
                },
                "subject": {
                    "reference": "Patient/809799",
                    "display": "Perez, Juan (Paciente)"
                },
                "encounter": {
                    "reference": "Encounter/809853"
                },
                "performer": [
                    {
                        "actor": {
                            "reference": "Practitioner/809854",
                            "display": "Dra. Katia Roque"
                        }
                    }
                ],
                "bodySite": [
                    {
                        "text": "Pieza dental 36 (mandíbula inferior izquierda)"
                    }
                ],
                "outcome": {
                    "text": "Extracción completa. Hemostasia lograda. Indicaciones post-operatorias entregadas."
                },
                "note": [
                    {
                        "authorReference": {
                            "reference": "Practitioner/dr-456",
                            "display": "Dra. Ana López"
                        },
                        "time": "2025-09-11T09:45:00-05:00",
                        "text": "Paciente toleró procedimiento. Se prescribió analgésico y enjuague antiséptico."
                    }
                ]
            },
            "request": {
                "method": "POST",
                "url": "Procedure/809857/_history/1"
            },
            "response": {
                "status": "201 Created",
                "etag": "W/\"1\""
            }
        },
        {
            "fullUrl": "https://hapi.fhir.org/baseR5/Procedure/809852",
            "resource": {
                "resourceType": "Procedure",
                "id": "809852",
                "meta": {
                    "versionId": "1",
                    "lastUpdated": "2025-09-12T13:22:18.545+00:00",
                    "source": "#zcdN3mfpxn6nmwdO",
                    "profile": [
                        "http://example.org/fhir/StructureDefinition/ProcedureDentalClinico"
                    ]
                },
                "text": {
                    "status": "generated",
                    "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">Exodoncia en paciente pediátrico (pieza dental 36, realizada por la Dra. Ana López)</div>"
                },
                "identifier": [
                    {
                        "system": "http://clinicadental.example.org/procedures",
                        "value": "EXO-20250911-0001"
                    }
                ],
                "status": "completed",
                "statusReason": {
                    "text": "Procedimiento exitoso sin complicaciones"
                },
                "category": [
                    {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/procedure-category",
                                "code": "surgical",
                                "display": "Surgical"
                            }
                        ],
                        "text": "Odontología"
                    }
                ],
                "code": {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "80146002",
                            "display": "Tooth extraction"
                        },
                        {
                            "system": "http://example.org/fhir/CodeSystem/procedimientosDentales",
                            "code": "EXO-01",
                            "display": "Exodoncia"
                        }
                    ],
                    "text": "Exodoncia (extracción dental)"
                },
                "subject": {
                    "reference": "Patient/809785",
                    "display": "Perez, Juan (Paciente)"
                },
                "encounter": {
                    "reference": "Encounter/809787"
                },
                "performer": [
                    {
                        "actor": {
                            "reference": "Practitioner/809783",
                            "display": "Dra. Katia Roque"
                        }
                    }
                ],
                "bodySite": [
                    {
                        "text": "Pieza dental 36 (mandíbula inferior izquierda)"
                    }
                ],
                "outcome": {
                    "text": "Extracción completa. Hemostasia lograda. Indicaciones post-operatorias entregadas."
                },
                "note": [
                    {
                        "authorReference": {
                            "reference": "Practitioner/dr-456",
                            "display": "Dra. Ana López"
                        },
                        "time": "2025-09-11T09:45:00-05:00",
                        "text": "Paciente toleró procedimiento. Se prescribió analgésico y enjuague antiséptico."
                    }
                ]
            },
            "request": {
                "method": "POST",
                "url": "Procedure/809852/_history/1"
            },
            "response": {
                "status": "201 Created",
                "etag": "W/\"1\""
            }
        },
        {
            "fullUrl": "https://hapi.fhir.org/baseR5/Procedure/809798",
            "request": {
                "method": "DELETE",
                "url": "Procedure/809798/_history/3"
            },
            "response": {
                "status": "200 OK",
                "etag": "W/\"3\""
            }
        },
        {
            "fullUrl": "https://hapi.fhir.org/baseR5/Procedure/809798",
            "resource": {
                "resourceType": "Procedure",
                "id": "809798",
                "meta": {
                    "versionId": "2",
                    "lastUpdated": "2025-09-11T22:50:32.676+00:00",
                    "source": "#imKmZ3LZY5LPMOsc",
                    "profile": [
                        "http://example.org/fhir/StructureDefinition/ProcedureDentalHospital"
                    ]
                },
                "identifier": [
                    {
                        "system": "http://clinicadental.example.org/procedures",
                        "value": "EXO-20250911-0001"
                    }
                ],
                "status": "completed",
                "statusReason": {
                    "text": "Procedimiento exitoso sin complicaciones"
                },
                "category": [
                    {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/procedure-category",
                                "code": "surgical",
                                "display": "Surgical"
                            }
                        ],
                        "text": "Odontología"
                    }
                ],
                "code": {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "80146002",
                            "display": "Tooth extraction"
                        },
                        {
                            "system": "http://example.org/fhir/CodeSystem/procedimientosDentales",
                            "code": "EXO-01",
                            "display": "Exodoncia"
                        }
                    ],
                    "text": "Exodoncia (extracción dental)"
                },
                "subject": {
                    "reference": "Patient/809785",
                    "display": "Perez, Juan (Paciente)"
                },
                "encounter": {
                    "reference": "Encounter/809787"
                },
                "performer": [
                    {
                        "actor": {
                            "reference": "Practitioner/809783",
                            "display": "Dra. Ana López"
                        }
                    }
                ],
                "bodySite": [
                    {
                        "text": "Pieza dental 36 (mandíbula inferior izquierda)"
                    },
                    {
                        "text": "Pieza dental 37 (mandíbula inferior izquierda)"
                    }
                ],
                "outcome": {
                    "text": "Extracción completa. Hemostasia lograda. Indicaciones post-operatorias entregadas."
                },
                "note": [
                    {
                        "authorReference": {
                            "reference": "Practitioner/809783",
                            "display": "Dra. Ana López"
                        },
                        "time": "2025-09-11T09:45:00-05:00",
                        "text": "Paciente toleró procedimiento. Se prescribió analgésico y enjuague antiséptico."
                    }
                ]
            },
            "request": {
                "method": "PUT",
                "url": "Procedure/809798/_history/2"
            },
            "response": {
                "status": "200 OK",
                "etag": "W/\"2\""
            }
        },
        {
            "fullUrl": "https://hapi.fhir.org/baseR5/Procedure/809798",
            "resource": {
                "resourceType": "Procedure",
                "id": "809798",
                "meta": {
                    "versionId": "1",
                    "lastUpdated": "2025-09-11T22:36:34.590+00:00",
                    "source": "#dnQnNGQMy80uwlHX",
                    "profile": [
                        "http://example.org/fhir/StructureDefinition/ProcedureDentalClinico"
                    ]
                },
                "text": {
                    "status": "generated",
                    "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">Exodoncia en paciente pediátrico (pieza dental 36, realizada por la Dra. Ana López)</div>"
                },
                "identifier": [
                    {
                        "system": "http://clinicadental.example.org/procedures",
                        "value": "EXO-20250911-0001"
                    }
                ],
                "status": "completed",
                "statusReason": {
                    "text": "Procedimiento exitoso sin complicaciones"
                },
                "category": [
                    {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/procedure-category",
                                "code": "surgical",
                                "display": "Surgical"
                            }
                        ],
                        "text": "Odontología"
                    }
                ],
                "code": {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "80146002",
                            "display": "Tooth extraction"
                        },
                        {
                            "system": "http://example.org/fhir/CodeSystem/procedimientosDentales",
                            "code": "EXO-01",
                            "display": "Exodoncia"
                        }
                    ],
                    "text": "Exodoncia (extracción dental)"
                },
                "subject": {
                    "reference": "Patient/809785",
                    "display": "Perez, Juan (Paciente)"
                },
                "encounter": {
                    "reference": "Encounter/809787"
                },
                "performer": [
                    {
                        "actor": {
                            "reference": "Practitioner/809783",
                            "display": "Dra. Ana López"
                        }
                    }
                ],
                "bodySite": [
                    {
                        "text": "Pieza dental 36 (mandíbula inferior izquierda)"
                    }
                ],
                "outcome": {
                    "text": "Extracción completa. Hemostasia lograda. Indicaciones post-operatorias entregadas."
                },
                "note": [
                    {
                        "authorReference": {
                            "reference": "Practitioner/dr-456",
                            "display": "Dra. Ana López"
                        },
                        "time": "2025-09-11T09:45:00-05:00",
                        "text": "Paciente toleró procedimiento. Se prescribió analgésico y enjuague antiséptico."
                    }
                ]
            },
            "request": {
                "method": "POST",
                "url": "Procedure/809798/_history/1"
            },
            "response": {
                "status": "201 Created",
                "etag": "W/\"1\""
            }
        },
        {
            "fullUrl": "https://hapi.fhir.org/baseR5/Procedure/809797",
            "resource": {
                "resourceType": "Procedure",
                "id": "809797",
                "meta": {
                    "versionId": "1",
                    "lastUpdated": "2025-09-11T22:35:11.105+00:00",
                    "source": "#Oxebfvs5nQegVFex",
                    "profile": [
                        "http://example.org/fhir/StructureDefinition/ProcedureDentalClinico"
                    ]
                },
                "text": {
                    "status": "generated",
                    "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">Exodoncia en paciente pediátrico (pieza dental 36, realizada por la Dra. Ana López)</div>"
                },
                "identifier": [
                    {
                        "system": "http://clinicadental.example.org/procedures",
                        "value": "EXO-20250911-0001"
                    }
                ],
                "status": "completed",
                "statusReason": {
                    "text": "Procedimiento exitoso sin complicaciones"
                },
                "category": [
                    {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/procedure-category",
                                "code": "surgical",
                                "display": "Surgical"
                            }
                        ],
                        "text": "Odontología"
                    }
                ],
                "code": {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "80146002",
                            "display": "Tooth extraction"
                        },
                        {
                            "system": "http://example.org/fhir/CodeSystem/procedimientosDentales",
                            "code": "EXO-01",
                            "display": "Exodoncia"
                        }
                    ],
                    "text": "Exodoncia (extracción dental)"
                },
                "subject": {
                    "reference": "Patient/809785",
                    "display": "Perez, Juan (Paciente)"
                },
                "encounter": {
                    "reference": "Encounter/809787"
                },
                "performer": [
                    {
                        "actor": {
                            "reference": "Practitioner/809783",
                            "display": "Dra. Ana López"
                        }
                    }
                ],
                "bodySite": [
                    {
                        "text": "Pieza dental 36 (mandíbula inferior izquierda)"
                    }
                ],
                "outcome": {
                    "text": "Extracción completa. Hemostasia lograda. Indicaciones post-operatorias entregadas."
                },
                "note": [
                    {
                        "authorReference": {
                            "reference": "Practitioner/dr-456",
                            "display": "Dra. Ana López"
                        },
                        "time": "2025-09-11T09:45:00-05:00",
                        "text": "Paciente toleró procedimiento. Se prescribió analgésico y enjuague antiséptico."
                    }
                ]
            },
            "request": {
                "method": "POST",
                "url": "Procedure/809797/_history/1"
            },
            "response": {
                "status": "201 Created",
                "etag": "W/\"1\""
            }
        },
        {
            "fullUrl": "https://hapi.fhir.org/baseR5/Procedure/809796",
            "resource": {
                "resourceType": "Procedure",
                "id": "809796",
                "meta": {
                    "versionId": "1",
                    "lastUpdated": "2025-09-11T22:32:03.342+00:00",
                    "source": "#l6gDTwAAQBbTEGDi",
                    "profile": [
                        "http://example.org/fhir/StructureDefinition/ProcedureDentalClinico"
                    ]
                },
                "text": {
                    "status": "generated",
                    "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">Exodoncia en paciente pediátrico (pieza dental 36, realizada por la Dra. Ana López)</div>"
                },
                "identifier": [
                    {
                        "system": "http://clinicadental.example.org/procedures",
                        "value": "EXO-20250911-0001"
                    }
                ],
                "status": "completed",
                "statusReason": {
                    "text": "Procedimiento exitoso sin complicaciones"
                },
                "category": [
                    {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/procedure-category",
                                "code": "surgical",
                                "display": "Surgical"
                            }
                        ],
                        "text": "Odontología"
                    }
                ],
                "code": {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "80146002",
                            "display": "Tooth extraction"
                        },
                        {
                            "system": "http://example.org/fhir/CodeSystem/procedimientosDentales",
                            "code": "EXO-01",
                            "display": "Exodoncia"
                        }
                    ],
                    "text": "Exodoncia (extracción dental)"
                },
                "subject": {
                    "reference": "Patient/809785",
                    "display": "Perez, Juan (Paciente)"
                },
                "encounter": {
                    "reference": "Encounter/809787"
                },
                "performer": [
                    {
                        "actor": {
                            "reference": "Practitioner/809783",
                            "display": "Dra. Ana López"
                        }
                    }
                ],
                "bodySite": [
                    {
                        "text": "Pieza dental 36 (mandíbula inferior izquierda)"
                    }
                ],
                "outcome": {
                    "text": "Extracción completa. Hemostasia lograda. Indicaciones post-operatorias entregadas."
                },
                "note": [
                    {
                        "authorReference": {
                            "reference": "Practitioner/dr-456",
                            "display": "Dra. Ana López"
                        },
                        "time": "2025-09-11T09:45:00-05:00",
                        "text": "Paciente toleró procedimiento. Se prescribió analgésico y enjuague antiséptico."
                    }
                ]
            },
            "request": {
                "method": "POST",
                "url": "Procedure/809796/_history/1"
            },
            "response": {
                "status": "201 Created",
                "etag": "W/\"1\""
            }
        },
        {
            "fullUrl": "https://hapi.fhir.org/baseR5/Procedure/809795",
            "resource": {
                "resourceType": "Procedure",
                "id": "809795",
                "meta": {
                    "versionId": "1",
                    "lastUpdated": "2025-09-11T22:31:14.683+00:00",
                    "source": "#jFfBSzXOt9Rq5Fzm",
                    "profile": [
                        "http://example.org/fhir/StructureDefinition/ProcedureDentalClinico"
                    ]
                },
                "identifier": [
                    {
                        "system": "http://clinicadental.example.org/procedures",
                        "value": "EXO-20250911-0001"
                    }
                ],
                "status": "completed",
                "statusReason": {
                    "text": "Procedimiento exitosos sin complicaciones"
                },
                "category": [
                    {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/procedure-category",
                                "code": "surgical",
                                "display": "Surgical"
                            }
                        ],
                        "text": "Odontología"
                    }
                ],
                "code": {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "80146002",
                            "display": "Tooth extraction"
                        },
                        {
                            "system": "http://example.org/fhir/CodeSystem/procedimientosDentales",
                            "code": "EXO-01",
                            "display": "Exodoncia"
                        }
                    ],
                    "text": "Exodoncia (extracción dental)"
                },
                "subject": {
                    "reference": "Patient/809785",
                    "display": "Perez, Juan (Paciente)"
                },
                "encounter": {
                    "reference": "Encounter/809787"
                },
                "performer": [
                    {
                        "actor": {
                            "reference": "Practitioner/809783",
                            "display": "Dra. Ana López"
                        }
                    }
                ],
                "bodySite": [
                    {
                        "text": "Pieza dental 36 (mandíbula inferior izquierda)"
                    }
                ],
                "outcome": {
                    "text": "Extracción completa. Hemostasia lograda. Indicaciones post-operatorias entregadas."
                },
                "note": [
                    {
                        "authorReference": {
                            "reference": "Practitioner/dr-456",
                            "display": "Dra. Ana López"
                        },
                        "time": "2025-09-11T09:45:00-05:00",
                        "text": "Paciente toleró procedimiento. Se prescribió analgésico y enjuague antiséptico."
                    }
                ]
            },
            "request": {
                "method": "POST",
                "url": "Procedure/809795/_history/1"
            },
            "response": {
                "status": "201 Created",
                "etag": "W/\"1\""
            }
        },
        {
            "fullUrl": "https://hapi.fhir.org/baseR5/Procedure/809794",
            "resource": {
                "resourceType": "Procedure",
                "id": "809794",
                "meta": {
                    "versionId": "1",
                    "lastUpdated": "2025-09-11T22:09:28.473+00:00",
                    "source": "#gPKqyALnOT652lk0",
                    "profile": [
                        "http://example.org/fhir/StructureDefinition/ProcedureDentalHospital"
                    ]
                },
                "identifier": [
                    {
                        "system": "http://clinicadental.example.org/procedures",
                        "value": "EXO-20250911-0001"
                    }
                ],
                "status": "completed",
                "statusReason": {
                    "text": "Procedimiento exitoso sin complicaciones"
                },
                "category": [
                    {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/procedure-category",
                                "code": "surgical",
                                "display": "Surgical"
                            }
                        ],
                        "text": "Odontología"
                    }
                ],
                "code": {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "80146002",
                            "display": "Tooth extraction"
                        },
                        {
                            "system": "http://example.org/fhir/CodeSystem/procedimientosDentales",
                            "code": "EXO-01",
                            "display": "Exodoncia"
                        }
                    ],
                    "text": "Exodoncia (extracción dental)"
                },
                "subject": {
                    "reference": "Patient/809785",
                    "display": "Perez, Juan (Paciente)"
                },
                "encounter": {
                    "reference": "Encounter/809787"
                },
                "performer": [
                    {
                        "actor": {
                            "reference": "Practitioner/809783",
                            "display": "Dra. Ana López"
                        }
                    }
                ],
                "bodySite": [
                    {
                        "text": "Pieza dental 36 (mandíbula inferior izquierda)"
                    }
                ],
                "outcome": {
                    "text": "Extracción completa. Hemostasia lograda. Indicaciones post-operatorias entregadas."
                },
                "note": [
                    {
                        "authorReference": {
                            "reference": "Practitioner/dr-456",
                            "display": "Dra. Ana López"
                        },
                        "time": "2025-09-11T09:45:00-05:00",
                        "text": "Paciente toleró procedimiento. Se prescribió analgésico y enjuague antiséptico."
                    }
                ]
            },
            "request": {
                "method": "POST",
                "url": "Procedure/809794/_history/1"
            },
            "response": {
                "status": "201 Created",
                "etag": "W/\"1\""
            }
        },
        {
            "fullUrl": "https://hapi.fhir.org/baseR5/Procedure/809789",
            "resource": {
                "resourceType": "Procedure",
                "id": "809789",
                "meta": {
                    "versionId": "2",
                    "lastUpdated": "2025-09-11T20:32:50.019+00:00",
                    "source": "#gvAF7EqQRxhdDkpW",
                    "profile": [
                        "http://example.org/fhir/StructureDefinition/ProcedureDentalHospital"
                    ]
                },
                "identifier": [
                    {
                        "system": "http://clinicadental.example.org/procedures",
                        "value": "EXO-20250911-0001"
                    }
                ],
                "status": "completed",
                "statusReason": {
                    "text": "Procedimiento exitoso sin complicaciones"
                },
                "category": [
                    {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/procedure-category",
                                "code": "surgical",
                                "display": "Surgical"
                            }
                        ],
                        "text": "Odontología"
                    }
                ],
                "code": {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "80146002",
                            "display": "Tooth extraction"
                        },
                        {
                            "system": "http://example.org/fhir/CodeSystem/procedimientosDentales",
                            "code": "EXO-01",
                            "display": "Exodoncia"
                        }
                    ],
                    "text": "Exodoncia (extracción dental)"
                },
                "subject": {
                    "reference": "Patient/809785",
                    "display": "Perez, Juan (Paciente)"
                },
                "encounter": {
                    "reference": "Encounter/809787"
                },
                "performer": [
                    {
                        "actor": {
                            "reference": "Practitioner/809783",
                            "display": "Dra. Ana López"
                        }
                    }
                ],
                "bodySite": [
                    {
                        "text": "Pieza dental 36 (mandíbula inferior izquierda)"
                    },
                    {
                        "text": "Pieza dental 37 (mandíbula inferior izquierda)"
                    }
                ],
                "outcome": {
                    "text": "Extracción completa. Hemostasia lograda. Indicaciones post-operatorias entregadas."
                },
                "note": [
                    {
                        "authorReference": {
                            "reference": "Practitioner/809783",
                            "display": "Dra. Ana López"
                        },
                        "time": "2025-09-11T09:45:00-05:00",
                        "text": "Paciente toleró procedimiento. Se prescribió analgésico y enjuague antiséptico."
                    }
                ]
            },
            "request": {
                "method": "PUT",
                "url": "Procedure/809789/_history/2"
            },
            "response": {
                "status": "200 OK",
                "etag": "W/\"2\""
            }
        },
        {
            "fullUrl": "https://hapi.fhir.org/baseR5/Procedure/exodoncia-001",
            "resource": {
                "resourceType": "Procedure",
                "id": "exodoncia-001",
                "meta": {
                    "versionId": "1",
                    "lastUpdated": "2025-09-11T20:14:26.750+00:00",
                    "source": "#Wz8zUn3CswSeprEr",
                    "profile": [
                        "http://example.org/fhir/StructureDefinition/ProcedureDentalHospital"
                    ]
                },
                "identifier": [
                    {
                        "system": "http://clinicadental.example.org/procedures",
                        "value": "EXO-20250911-0001"
                    }
                ],
                "status": "completed",
                "statusReason": {
                    "text": "Procedimiento exitoso sin complicaciones"
                },
                "category": [
                    {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/procedure-category",
                                "code": "surgical",
                                "display": "Surgical"
                            }
                        ],
                        "text": "Odontología"
                    }
                ],
                "code": {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "80146002",
                            "display": "Tooth extraction"
                        },
                        {
                            "system": "http://example.org/fhir/CodeSystem/procedimientosDentales",
                            "code": "EXO-01",
                            "display": "Exodoncia"
                        }
                    ],
                    "text": "Exodoncia (extracción dental)"
                },
                "subject": {
                    "reference": "Patient/809785",
                    "display": "Perez, Juan (Paciente)"
                },
                "encounter": {
                    "reference": "Encounter/809787"
                },
                "performer": [
                    {
                        "actor": {
                            "reference": "Practitioner/809783",
                            "display": "Dra. Ana López"
                        }
                    }
                ],
                "bodySite": [
                    {
                        "text": "Pieza dental 36 (mandíbula inferior izquierda)"
                    },
                    {
                        "text": "Pieza dental 37 (mandíbula inferior izquierda)"
                    }
                ],
                "outcome": {
                    "text": "Extracción completa. Hemostasia lograda. Indicaciones post-operatorias entregadas."
                },
                "note": [
                    {
                        "authorReference": {
                            "reference": "Practitioner/809783",
                            "display": "Dra. Ana López"
                        },
                        "time": "2025-09-11T09:45:00-05:00",
                        "text": "Paciente toleró procedimiento. Se prescribió analgésico y enjuague antiséptico."
                    }
                ]
            },
            "request": {
                "method": "POST",
                "url": "Procedure/exodoncia-001/_history/1"
            },
            "response": {
                "status": "201 Created",
                "etag": "W/\"1\""
            }
        },
        {
            "fullUrl": "https://hapi.fhir.org/baseR5/Procedure/809789",
            "resource": {
                "resourceType": "Procedure",
                "id": "809789",
                "meta": {
                    "versionId": "1",
                    "lastUpdated": "2025-09-11T20:00:56.440+00:00",
                    "source": "#LVnIT8STdCbAfY3D",
                    "profile": [
                        "http://example.org/fhir/StructureDefinition/ProcedureDentalHospital"
                    ]
                },
                "identifier": [
                    {
                        "system": "http://clinicadental.example.org/procedures",
                        "value": "EXO-20250911-0001"
                    }
                ],
                "status": "completed",
                "statusReason": {
                    "text": "Procedimiento exitoso sin complicaciones"
                },
                "category": [
                    {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/procedure-category",
                                "code": "surgical",
                                "display": "Surgical"
                            }
                        ],
                        "text": "Odontología"
                    }
                ],
                "code": {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "80146002",
                            "display": "Tooth extraction"
                        },
                        {
                            "system": "http://example.org/fhir/CodeSystem/procedimientosDentales",
                            "code": "EXO-01",
                            "display": "Exodoncia"
                        }
                    ],
                    "text": "Exodoncia (extracción dental)"
                },
                "subject": {
                    "reference": "Patient/809785",
                    "display": "Perez, Juan (Paciente)"
                },
                "encounter": {
                    "reference": "Encounter/809787"
                },
                "performer": [
                    {
                        "actor": {
                            "reference": "Practitioner/809783",
                            "display": "Dra. Ana López"
                        }
                    }
                ],
                "bodySite": [
                    {
                        "text": "Pieza dental 36 (mandíbula inferior izquierda)"
                    }
                ],
                "outcome": {
                    "text": "Extracción completa. Hemostasia lograda. Indicaciones post-operatorias entregadas."
                },
                "note": [
                    {
                        "authorReference": {
                            "reference": "Practitioner/dr-456",
                            "display": "Dra. Ana López"
                        },
                        "time": "2025-09-11T09:45:00-05:00",
                        "text": "Paciente toleró procedimiento. Se prescribió analgésico y enjuague antiséptico."
                    }
                ]
            },
            "request": {
                "method": "POST",
                "url": "Procedure/809789/_history/1"
            },
            "response": {
                "status": "201 Created",
                "etag": "W/\"1\""
            }
        },
        {
            "fullUrl": "https://hapi.fhir.org/baseR5/Procedure/809753",
            "resource": {
                "resourceType": "Procedure",
                "id": "809753",
                "meta": {
                    "versionId": "2",
                    "lastUpdated": "2025-09-11T03:46:06.964+00:00",
                    "source": "#bPzqJJBHy0ShnvM7"
                },
                "status": "completed",
                "code": {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "55162003",
                            "display": "Extracción de diente (procedimiento)"
                        }
                    ],
                    "text": "Exodoncia"
                },
                "subject": {
                    "reference": "Patient/809402"
                },
                "note": [
                    {
                        "text": "Exodoncia de la pieza 1.6."
                    }
                ]
            },
            "request": {
                "method": "PUT",
                "url": "Procedure/809753/_history/2"
            },
            "response": {
                "status": "200 OK",
                "etag": "W/\"2\""
            }
        },
        {
            "fullUrl": "https://hapi.fhir.org/baseR5/Procedure/809753",
            "resource": {
                "resourceType": "Procedure",
                "id": "809753",
                "meta": {
                    "versionId": "1",
                    "lastUpdated": "2025-09-11T02:24:08.044+00:00",
                    "source": "#P0Tli8RosMMjCHwI"
                },
                "status": "completed",
                "code": {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "55162003",
                            "display": "Extracción de diente (procedimiento)"
                        }
                    ],
                    "text": "Exodoncia"
                },
                "subject": {
                    "reference": "Patient/809402"
                },
                "note": [
                    {
                        "text": "Exodoncia de paciente en clínica universitaria"
                    }
                ]
            },
            "request": {
                "method": "POST",
                "url": "Procedure/809753/_history/1"
            },
            "response": {
                "status": "201 Created",
                "etag": "W/\"1\""
            }
        },
        {
            "fullUrl": "https://hapi.fhir.org/baseR5/Procedure/809731",
            "request": {
                "method": "DELETE",
                "url": "Procedure/809731/_history/3"
            },
            "response": {
                "status": "200 OK",
                "etag": "W/\"3\""
            }
        }
    ]
}