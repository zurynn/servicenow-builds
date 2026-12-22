import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '317a572105df496ba1c5e4e0e3c41e8d'
                    }
                    br0: {
                        table: 'sys_script'
                        id: 'de6bd9ef60c443cca2fed226414d603c'
                        deleted: true
                    }
                    cs0: {
                        table: 'sys_script_client'
                        id: '66cb33a368ae462eb855a4dc116705b0'
                        deleted: true
                    }
                    developer_tool_access: {
                        table: 'sc_cat_item'
                        id: 'b8960591c764476f8f7d2d2a76babbce'
                    }
                    fail_create_user: {
                        table: 'sys_atf_step'
                        id: '750fb85df4db452eabaacb91b762eb5f'
                    }
                    fail_open_item: {
                        table: 'sys_atf_step'
                        id: '00a02680d36b4748a316722733c87b8f'
                    }
                    fail_order_blocked: {
                        table: 'sys_atf_step'
                        id: '88575db5b72d494993d5b177edf6ebcf'
                    }
                    fail_set_values: {
                        table: 'sys_atf_step'
                        id: '8597ca15708c46df86f6cae702cd96e5'
                    }
                    fail_tool_name_required: {
                        table: 'sys_atf_step'
                        id: 'b73d9c28ca3547c38b12eeae1d1c67a2'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '110b18bcbd1443018f967d1eba5a5818'
                    }
                    pass_create_user: {
                        table: 'sys_atf_step'
                        id: '2fa14d61307d4bc9b9534154f121ea24'
                    }
                    pass_open_item: {
                        table: 'sys_atf_step'
                        id: 'eaf1ec7deecf4493905c2a3c04b0e343'
                    }
                    pass_order: {
                        table: 'sys_atf_step'
                        id: '7a26bc298211446f841303c9e9aa261f'
                    }
                    pass_ritm_exists: {
                        table: 'sys_atf_step'
                        id: '2a4dc3afa88f4125b1d0f13c82b8fd78'
                    }
                    pass_set_values: {
                        table: 'sys_atf_step'
                        id: 'c479a4a10a76406b9665cd537faf8107'
                    }
                    pass_tool_name_hidden: {
                        table: 'sys_atf_step'
                        id: '41c063e64d444c92b1193bdaed3543d7'
                    }
                    src_server_script_ts: {
                        table: 'sys_module'
                        id: 'e3a965c879784dc79bbb34089943c3ca'
                        deleted: true
                    }
                    test_dev_tool_order_vs_code: {
                        table: 'sys_atf_test'
                        id: 'db34207474454f249cb3e626fb7bbc3b'
                    }
                    test_dev_tool_other_requires_name: {
                        table: 'sys_atf_test'
                        id: 'ad020387c44f4cc98939944b1de45f1f'
                    }
                    tool_other_policy: {
                        table: 'catalog_ui_policy'
                        id: '00f38c99848645fa825a1ce22ff95aac'
                    }
                }
                composite: [
                    {
                        table: 'item_option_new'
                        id: '00a9728bd1d54b4e8a15935a5b991718'
                        key: {
                            cat_item: 'b8960591c764476f8f7d2d2a76babbce'
                            variable_set: 'NULL'
                            name: 'other_tool'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: '0c4625c4ce1f493192b4257d17e71d63'
                        key: {
                            question: {
                                id: '9009234bcee64929b18c3cb0a88a6de3'
                                key: {
                                    cat_item: 'b8960591c764476f8f7d2d2a76babbce'
                                    variable_set: 'NULL'
                                    name: 'tool'
                                }
                            }
                            value: 'postman'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '17178b7ea654452ebce21c92274928bc'
                        key: {
                            document_key: '2fa14d61307d4bc9b9534154f121ea24'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '18d34140071b4dc2b0543e7888069d69'
                        key: {
                            document_key: '2a4dc3afa88f4125b1d0f13c82b8fd78'
                            variable: '915990ab531000109e02ddeeff7b12f8'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '18d732688d3c43d0b4ccd0c3d0682aff'
                        key: {
                            document_key: '00a02680d36b4748a316722733c87b8f'
                            variable: 'ac615adc73e703008e6b0d573cf6a702'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1f74f20d642b4f55817e343a4e344fb6'
                        key: {
                            document_key: '88575db5b72d494993d5b177edf6ebcf'
                            variable: 'b27f92915f23030076861f9f2f731356'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '21237d037f1741fa91e0bba089d69af9'
                        key: {
                            document_key: 'c479a4a10a76406b9665cd537faf8107'
                            variable: '3f3525f48703030070870cf888cb0b37'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '22fd17bf21c34595bf3da79e9d3e5cbc'
                        key: {
                            document_key: 'eaf1ec7deecf4493905c2a3c04b0e343'
                            variable: 'ac615adc73e703008e6b0d573cf6a702'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2ef3a3a80b7f472eaf048c0096053a56'
                        key: {
                            document_key: '750fb85df4db452eabaacb91b762eb5f'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '30711c3b279d42a5980dfffc4f5b85f2'
                        key: {
                            document_key: 'b73d9c28ca3547c38b12eeae1d1c67a2'
                            variable: 'd92b4dd673142300688e0d573cf6a7c3'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3938a73c902442f59a789f38a01404a4'
                        key: {
                            document_key: '750fb85df4db452eabaacb91b762eb5f'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '40009bfe1de74882a1f343dd2913c65a'
                        key: {
                            document_key: '750fb85df4db452eabaacb91b762eb5f'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '49a4f265e9e64bf9bd51a498cfb4b676'
                        key: {
                            document_key: 'b73d9c28ca3547c38b12eeae1d1c67a2'
                            variable: '516e57b99f1303002528d4b4232e700b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4c63e2e92f2f4eaaaba5766df38c559b'
                        key: {
                            document_key: '00a02680d36b4748a316722733c87b8f'
                            variable: '83d1dadc73e703008e6b0d573cf6a779'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4e91bc7a0d214a36a944973b3c212373'
                        key: {
                            document_key: '2fa14d61307d4bc9b9534154f121ea24'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4eb1fe2bed10418e9ca7c0fb799d8cda'
                        key: {
                            document_key: '7a26bc298211446f841303c9e9aa261f'
                            variable: 'b27f92915f23030076861f9f2f731356'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4f2b69aaa2e44024aa19c22aad74c79c'
                        key: {
                            document_key: '00a02680d36b4748a316722733c87b8f'
                            variable: '3731d6dc73e703008e6b0d573cf6a788'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '51948a05f368482aa86a6ab6b73b85a9'
                        key: {
                            document_key: '750fb85df4db452eabaacb91b762eb5f'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '55c4ea48a847480685eb478a6c86f36f'
                        key: {
                            document_key: '2fa14d61307d4bc9b9534154f121ea24'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sc_cat_item_category'
                        id: '5b6f4b5510684eddbd026351e0c69764'
                        key: {
                            sc_cat_item: 'b8960591c764476f8f7d2d2a76babbce'
                            sc_category: '2809952237b1300054b6a3549dbe5dd4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '730f1591ce3b4d27a7b2b53fc914632f'
                        key: {
                            document_key: '2fa14d61307d4bc9b9534154f121ea24'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '751e7fab58b24b9294acbba943e43c0e'
                        key: {
                            document_key: '41c063e64d444c92b1193bdaed3543d7'
                            variable: 'd92b4dd673142300688e0d573cf6a7c3'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '78399c66b51a47f58b8fff3114cfc092'
                        key: {
                            document_key: '41c063e64d444c92b1193bdaed3543d7'
                            variable: 'b4de97b99f1303002528d4b4232e7077'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7f04efd2a5504cb1bfe9e09a74bf7abf'
                        key: {
                            document_key: '2fa14d61307d4bc9b9534154f121ea24'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '82c9a961d73e465a908f689e03232371'
                        key: {
                            cat_item: 'b8960591c764476f8f7d2d2a76babbce'
                            variable_set: 'NULL'
                            name: 'justification'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '85f3fbcdbe4047f79c00a68ea61fdcc2'
                        key: {
                            document_key: '41c063e64d444c92b1193bdaed3543d7'
                            variable: '516e57b99f1303002528d4b4232e700b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '87be3ae2f5e545bdb1021ed79b157e9f'
                        key: {
                            document_key: 'eaf1ec7deecf4493905c2a3c04b0e343'
                            variable: '83d1dadc73e703008e6b0d573cf6a779'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '897e32908448405b858f902b1cefbf4d'
                        key: {
                            document_key: 'eaf1ec7deecf4493905c2a3c04b0e343'
                            variable: '3731d6dc73e703008e6b0d573cf6a788'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '9009234bcee64929b18c3cb0a88a6de3'
                        key: {
                            cat_item: 'b8960591c764476f8f7d2d2a76babbce'
                            variable_set: 'NULL'
                            name: 'tool'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '917b4917a43b4dd0b7ae80148132586d'
                        key: {
                            document_key: '41c063e64d444c92b1193bdaed3543d7'
                            variable: '080e93b99f1303002528d4b4232e706d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9605df9f86694ed8b73a0233f564738e'
                        key: {
                            document_key: '00a02680d36b4748a316722733c87b8f'
                            variable: '3a6e5fb15f1013001f1e1f9f2f7313e3'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9ad7c83f550c462c9da247f316b845dc'
                        key: {
                            document_key: '8597ca15708c46df86f6cae702cd96e5'
                            variable: '2fba49d673142300688e0d573cf6a748'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9c4a3920d6594025b7be6d1f58803e95'
                        key: {
                            document_key: 'c479a4a10a76406b9665cd537faf8107'
                            variable: 'd164adb48703030070870cf888cb0b30'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9ecf88b3ac4549a2bae9052e40772a3b'
                        key: {
                            document_key: 'b73d9c28ca3547c38b12eeae1d1c67a2'
                            variable: '00eb17799f1303002528d4b4232e70fe'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: 'a1bc1c694c98462aa63289f655471b2a'
                        key: {
                            question: {
                                id: '9009234bcee64929b18c3cb0a88a6de3'
                                key: {
                                    cat_item: 'b8960591c764476f8f7d2d2a76babbce'
                                    variable_set: 'NULL'
                                    name: 'tool'
                                }
                            }
                            value: 'vs_code'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: 'a37a9955a49649b391bb4ab69f66c9b4'
                        key: {
                            cat_item: 'b8960591c764476f8f7d2d2a76babbce'
                            variable_set: 'NULL'
                            name: 'requested_for'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a5b5a3fb394f4d60a950d1af86e5814e'
                        key: {
                            document_key: 'b73d9c28ca3547c38b12eeae1d1c67a2'
                            variable: 'b4de97b99f1303002528d4b4232e7077'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a8bd22cd81d14132a6f6b449268cd949'
                        key: {
                            document_key: '8597ca15708c46df86f6cae702cd96e5'
                            variable: 'd164adb48703030070870cf888cb0b30'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a921844870434ee19623153dd21f7166'
                        key: {
                            document_key: '41c063e64d444c92b1193bdaed3543d7'
                            variable: 'fe5d9f799f1303002528d4b4232e70d7'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'aa795954e6384f058cef40e90f0f9df5'
                        key: {
                            document_key: '8597ca15708c46df86f6cae702cd96e5'
                            variable: '3f3525f48703030070870cf888cb0b37'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'acd70c9becc74815982d385ec58f88bc'
                        key: {
                            document_key: 'eaf1ec7deecf4493905c2a3c04b0e343'
                            variable: '3a6e5fb15f1013001f1e1f9f2f7313e3'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b0067fab333d44f29bf243e053fdd019'
                        key: {
                            document_key: 'b73d9c28ca3547c38b12eeae1d1c67a2'
                            variable: 'b3be97b99f1303002528d4b4232e70ce'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b1c6321c01324e41878aeafa0bebc5da'
                        key: {
                            document_key: '750fb85df4db452eabaacb91b762eb5f'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b3908b9eb6f5462c9755567faf9d28a1'
                        key: {
                            document_key: '2a4dc3afa88f4125b1d0f13c82b8fd78'
                            variable: '78b8d86b531000109e02ddeeff7b12f3'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b7a7d0caad124e0386b50dd1c242b536'
                        key: {
                            document_key: '2a4dc3afa88f4125b1d0f13c82b8fd78'
                            variable: 'b86c0427531000109e02ddeeff7b1227'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b9967562f3784456a0e7d1840ac938bf'
                        key: {
                            document_key: '41c063e64d444c92b1193bdaed3543d7'
                            variable: 'b3be97b99f1303002528d4b4232e70ce'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'bafdeb31a56c497db12d07aab7dac04b'
                        key: {
                            document_key: '2fa14d61307d4bc9b9534154f121ea24'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c4b7e7f5d43b4ea8920aec84be1f8bff'
                        key: {
                            document_key: '2fa14d61307d4bc9b9534154f121ea24'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sc_cat_item_catalog'
                        id: 'c997f82002df42a88a321920d20d63fc'
                        key: {
                            sc_cat_item: 'b8960591c764476f8f7d2d2a76babbce'
                            sc_catalog: 'e0d08b13c3330100c8b837659bba8fb4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd25cda973ade48f883b534a523ddcb52'
                        key: {
                            document_key: '41c063e64d444c92b1193bdaed3543d7'
                            variable: '41ae57b99f1303002528d4b4232e7076'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: 'd4327c5ac5814122b36bbb3fb76c4640'
                        key: {
                            cat_item: 'b8960591c764476f8f7d2d2a76babbce'
                            variable_set: 'NULL'
                            name: 'needed_by'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: 'd5479b87ce924f148b42c503b969ca7e'
                        key: {
                            question: {
                                id: '9009234bcee64929b18c3cb0a88a6de3'
                                key: {
                                    cat_item: 'b8960591c764476f8f7d2d2a76babbce'
                                    variable_set: 'NULL'
                                    name: 'tool'
                                }
                            }
                            value: 'other'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd716df38484c482fa17bbcbf432decd9'
                        key: {
                            document_key: '750fb85df4db452eabaacb91b762eb5f'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'da1622f2aa554fb298414336c9df2de3'
                        key: {
                            document_key: 'b73d9c28ca3547c38b12eeae1d1c67a2'
                            variable: '41ae57b99f1303002528d4b4232e7076'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'ec1396efcaac48a4a39ef026d7b2a468'
                        key: {
                            id: '2a4dc3afa88f4125b1d0f13c82b8fd78'
                            table: 'var__m_atf_input_variable_2d82e3c7531400109e02ddeeff7b12a7'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ecf23371c3a64950a614de0bf657c5c7'
                        key: {
                            document_key: '41c063e64d444c92b1193bdaed3543d7'
                            variable: '00eb17799f1303002528d4b4232e70fe'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: 'ee14e09e7f62498f83d384d6a4bad5af'
                        key: {
                            question: {
                                id: '9009234bcee64929b18c3cb0a88a6de3'
                                key: {
                                    cat_item: 'b8960591c764476f8f7d2d2a76babbce'
                                    variable_set: 'NULL'
                                    name: 'tool'
                                }
                            }
                            value: 'claude_code'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ef3b02dd7bdb4e57b983efb826c2bdfb'
                        key: {
                            document_key: 'b73d9c28ca3547c38b12eeae1d1c67a2'
                            variable: '080e93b99f1303002528d4b4232e706d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f887ea03629e4c30b9c3a04e7a791c31'
                        key: {
                            document_key: '750fb85df4db452eabaacb91b762eb5f'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'catalog_ui_policy_action'
                        id: 'fa94791d256c4af99cabf40bfa4e9e76'
                        key: {
                            ui_policy: '00f38c99848645fa825a1ce22ff95aac'
                            catalog_variable: 'IO:00a9728bd1d54b4e8a15935a5b991718'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'fabd33c13970412885f730e155f30b71'
                        key: {
                            document_key: 'b73d9c28ca3547c38b12eeae1d1c67a2'
                            variable: 'fe5d9f799f1303002528d4b4232e70d7'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'fbb7cbcd20d74d4ba06aa6654302c23f'
                        key: {
                            document_key: '2a4dc3afa88f4125b1d0f13c82b8fd78'
                            variable: '02fb0027531000109e02ddeeff7b120b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ffa63af0feb745ce8bdb720fa36d6b11'
                        key: {
                            document_key: 'c479a4a10a76406b9665cd537faf8107'
                            variable: '2fba49d673142300688e0d573cf6a748'
                        }
                    },
                ]
            }
        }
    }
}
