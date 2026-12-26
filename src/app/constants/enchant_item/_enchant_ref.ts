// สร้างอัตโนมัติจากตาราง enchant ของต้นแบบ ห้ามแก้ด้วยมือ
const a0: string[] = ["Pow_Orb_1","Pow_Orb_2","Pow_Orb_3","Pow_Orb_4","Pow_Orb_5","Pow_Orb_6","Pow_Orb_7","Pow_Orb_8","Pow_Orb_9","Pow_Orb_10","Pow_Orb_11","Pow_Orb_12","Pow_Orb_13","Pow_Orb_14","Pow_Orb_15","Pow_Orb_16","Pow_Orb_17","Pow_Orb_18","Pow_Orb_19","Pow_Orb_20","Spl_Orb_1","Spl_Orb_2","Spl_Orb_3","Spl_Orb_4","Spl_Orb_5","Spl_Orb_6","Spl_Orb_7","Spl_Orb_8","Spl_Orb_9","Spl_Orb_10","Spl_Orb_11","Spl_Orb_12","Spl_Orb_13","Spl_Orb_14","Spl_Orb_15","Spl_Orb_16","Spl_Orb_17","Spl_Orb_18","Spl_Orb_19","Spl_Orb_20"];
const a1: string[] = ["Barmund_Con1","Barmund_Con2","Barmund_Con3","Barmund_Crt1","Barmund_Crt2","Barmund_Crt3","Barmund_Pow1","Barmund_Pow2","Barmund_Pow3","Barmund_Spl1","Barmund_Spl2","Barmund_Spl3","Barmund_Sta1","Barmund_Sta2","Barmund_Sta3","Barmund_Wis1","Barmund_Wis2","Barmund_Wis3"];
const a2: string[] = ["Ba_Agility1","Ba_Agility2","Ba_Agility3","Ba_Agility4","Ba_Agility5","Ba_focus1","Ba_focus2","Ba_focus3","Ba_focus4","Ba_focus5","Ba_Intelligence1","Ba_Intelligence2","Ba_Intelligence3","Ba_Intelligence4","Ba_Intelligence5","Ba_Mental1","Ba_Mental2","Ba_Mental3","Ba_Mental4","Ba_Mental5","Ba_Tenacity1","Ba_Tenacity2","Ba_Tenacity3","Ba_Tenacity4","Ba_Tenacity5"];
const a3: string[] = ["Booster_27_Enc"];
const a4: string[] = ["Sharp5","Attack_Delay_5","Hit_Plus5"];
const a5: string[] = ["Expert_Archer5","Expert_Fighter5","Expert_Magician5"];
const a6: string[] = ["Strength1","Strength2","Strength3","Inteligence1","Inteligence2","Inteligence3","Dexterity1","Dexterity2","Dexterity3","Agility1","Agility2","Agility3","Vitality1","Vitality2","Vitality3","Luck1","Luck2","Luck3"];
const a7: string[] = ["Spell2","Spell3","Spell4","Spell5","Fighting_Spirit3","Fighting_Spirit4","Fighting_Spirit5","Sharp1","Sharp2","Sharp3","Matk1","Matk2","Attack_Delay_1","Attack_Delay_2","Attack_Delay_3","Attack_Delay_4"];
const a8: string[] = ["Dexterity1","Dexterity2","Strength1","Strength2","Strength3","Strength4","Vitality1","Vitality2","Atk3"];
const a9: string[] = ["Atk3","Fighting_Spirit3","Fighting_Spirit4","Fighting_Spirit5","Fighting_Spirit6","Strength3","Strength4","Strength5","Matk1","Matk2","Matk3","Spell4","Dexterity3","Dexterity4","Dexterity5","Inteligence3","Inteligence4","Inteligence5"];
const a10: string[] = ["Atk2","Atk3","Fighting_Spirit2","Fighting_Spirit3","Fighting_Spirit4","Strength2","Strength3","Strength4","Matk1","Matk2","Spell3","Spell4","Dexterity3","Dexterity4","Inteligence3","Inteligence4"];
const a11: string[] = ["Atk1","Atk2","Atk3","Fighting_Spirit1","Fighting_Spirit2","Fighting_Spirit3","Strength1","Strength2","Strength3","Matk1","Spell2","Spell3","Dexterity2","Dexterity3","Inteligence2","Inteligence3"];
const a12: string[] = ["Dexterity1","Dexterity2","Dexterity3","Dexterity4","Inteligence1","Inteligence2","Inteligence3","Inteligence4","Strength4","Vitality1","Atk2","Matk2","Critical5"];
const a13: string[] = ["Dexterity1","Dexterity2","Dexterity3","Dexterity4","Inteligence1","Inteligence2","Vitality1"];
const a14: string[] = ["Dexterity2","Dexterity3","Dexterity4","Inteligence1","Inteligence2","Atk2"];
const a15: string[] = ["Expert_Archer2","Expert_Archer3","Expert_Archer4","Expert_Archer5","Expert_Archer6","Spell2","Spell3","Spell4","Spell5","Spell6","Fighting_Spirit4","Fighting_Spirit5","Fighting_Spirit6","Fighting_Spirit7","Fighting_Spirit8","Sharp2","Sharp3","Sharp4","Sharp5","Atk_Speed1","Matk1","Matk2","Strength2","Strength3","Strength4","Strength5","Strength6","Inteligence2","Inteligence3","Inteligence4","Inteligence5","Inteligence6","Dexterity2","Dexterity3","Dexterity4","Dexterity5","Dexterity6","Agility2","Agility3","Agility4","Agility5","Agility6","Vitality2","Vitality3","Vitality4","Vitality5","Vitality6","Luck2","Luck3","Luck4","Luck5","Luck6"];
const a16: string[] = ["Expert_Archer2","Expert_Archer3","Expert_Archer4","Expert_Archer5","Fighting_Spirit3","Fighting_Spirit4","Fighting_Spirit5","Fighting_Spirit6","Sharp2","Sharp3","Sharp4","Sharp5","Spell2","Spell3","Spell4","Spell5","Atk1","Atk2","Atk3","Fatal1","Fatal2","Fatal3","Fatal4"];
const a17: string[] = ["Expert_Archer4","Expert_Archer5","Fighting_Spirit6","Spell4","Spell5","Attack_Delay_3","Attack_Delay_4","Critical3","Critical4","Strength1","Strength2","Strength3","Inteligence1","Inteligence2","Inteligence3","Dexterity1","Dexterity2","Dexterity3","Agility1","Agility2","Agility3","Vitality1","Vitality2","Vitality3","Luck1","Luck2","Luck3"];
const a18: string[] = ["Expert_Archer1","Expert_Archer2","Expert_Archer3","Skill_Delay1","Skill_Delay2","Skill_Delay3","Attack_Delay_1","Attack_Delay_2","Attack_Delay_3","Critical2","Critical3","Critical4","Fatal1","Fatal2","Fatal3","Matk3p","Matk4p","Matk5p","Strength3","Inteligence3","Dexterity3","Agility3","Vitality3","Luck3"];
const a19: string[] = ["Expert_Archer1","Expert_Archer2","Expert_Archer3","Expert_Archer4","Expert_Archer5","Fighting_Spirit3","Fighting_Spirit4","Fighting_Spirit5","Spell2","Spell3","Spell4","Spell5","Fatal1","Fatal2","Fatal3","Fatal4"];
const a20: string[] = ["Reactor_A_STR","Reactor_A_INT","Reactor_A_DEF","Reactor_A_AVOI","Reactor_A_ATK","Reactor_A_MATK","Reactor_A_MHP","Reactor_A_MSP","Reactor_A_ASPD"];
const a21: string[] = ["Reactor_A_DEF","Reactor_A_AVOI","Reactor_A_ATK","Reactor_A_MATK","Reactor_A_MHP","Reactor_A_MSP","Reactor_A_ASPD"];
const a22: string[] = ["Racing_E_Mecha1","Racing_E_Mecha2","Racing_E_Mecha3","Expert_Archer1","Expert_Archer2","Fighting_Spirit1","Fighting_Spirit2","Sharp1","Sharp2","Fatal1","Fatal2","Spell1","Spell2","Attack_Delay_1","Attack_Delay_2"];
const a23: string[] = ["Strength1","Strength2","Strength3","Strength4","Inteligence1","Inteligence2","Inteligence3","Inteligence4","Dexterity1","Dexterity2","Dexterity3","Dexterity4","Agility1","Agility2","Agility3","Agility4","Vitality1","Vitality2","Vitality3","Vitality4","Luck1","Luck2","Luck3","Luck4"];
const a24: string[] = ["Racing_E_Gene1","Racing_E_Gene2","Racing_E_Gene3","Expert_Archer1","Expert_Archer2","Fighting_Spirit1","Fighting_Spirit2","Sharp1","Sharp2","Fatal1","Fatal2","Spell1","Spell2","Attack_Delay_1","Attack_Delay_2"];
const a25: string[] = ["Racing_E_Cross1","Racing_E_Cross2","Racing_E_Cross3","Expert_Archer1","Expert_Archer2","Fighting_Spirit1","Fighting_Spirit2","Sharp1","Sharp2","Fatal1","Fatal2","Spell1","Spell2","Attack_Delay_1","Attack_Delay_2"];
const a26: string[] = ["Racing_E_Chaser1","Racing_E_Chaser2","Racing_E_Chaser3","Expert_Archer1","Expert_Archer2","Fighting_Spirit1","Fighting_Spirit2","Sharp1","Sharp2","Fatal1","Fatal2","Spell1","Spell2","Attack_Delay_1","Attack_Delay_2"];
const a27: string[] = ["Racing_E_Warlock1","Racing_E_Warlock2","Racing_E_Warlock3","Expert_Archer1","Expert_Archer2","Fighting_Spirit1","Fighting_Spirit2","Sharp1","Sharp2","Fatal1","Fatal2","Spell1","Spell2","Attack_Delay_1","Attack_Delay_2"];
const a28: string[] = ["Racing_E_Sorcer1","Racing_E_Sorcer2","Racing_E_Sorcer3","Expert_Archer1","Expert_Archer2","Fighting_Spirit1","Fighting_Spirit2","Sharp1","Sharp2","Fatal1","Fatal2","Spell1","Spell2","Attack_Delay_1","Attack_Delay_2"];
const a29: string[] = ["Racing_E_Rune1","Racing_E_Rune2","Racing_E_Rune3","Expert_Archer1","Expert_Archer2","Fighting_Spirit1","Fighting_Spirit2","Sharp1","Sharp2","Fatal1","Fatal2","Spell1","Spell2","Attack_Delay_1","Attack_Delay_2"];
const a30: string[] = ["Racing_E_Royal1","Racing_E_Royal2","Racing_E_Royal3","Expert_Archer1","Expert_Archer2","Fighting_Spirit1","Fighting_Spirit2","Sharp1","Sharp2","Fatal1","Fatal2","Spell1","Spell2","Attack_Delay_1","Attack_Delay_2"];
const a31: string[] = ["Racing_E_Bishop1","Racing_E_Bishop2","Racing_E_Bishop3","Expert_Archer1","Expert_Archer2","Fighting_Spirit1","Fighting_Spirit2","Sharp1","Sharp2","Fatal1","Fatal2","Spell1","Spell2","Attack_Delay_1","Attack_Delay_2"];
const a32: string[] = ["Racing_E_Sura1","Racing_E_Sura2","Racing_E_Sura3","Expert_Archer1","Expert_Archer2","Fighting_Spirit1","Fighting_Spirit2","Sharp1","Sharp2","Fatal1","Fatal2","Spell1","Spell2","Attack_Delay_1","Attack_Delay_2"];
const a33: string[] = ["Racing_E_Ranger1","Racing_E_Ranger2","Racing_E_Ranger3","Expert_Archer1","Expert_Archer2","Fighting_Spirit1","Fighting_Spirit2","Sharp1","Sharp2","Fatal1","Fatal2","Spell1","Spell2","Attack_Delay_1","Attack_Delay_2"];
const a34: string[] = ["Racing_E_Wand_Min1","Racing_E_Wand_Min2","Racing_E_Wand_Min3","Expert_Archer1","Expert_Archer2","Fighting_Spirit1","Fighting_Spirit2","Sharp1","Sharp2","Fatal1","Fatal2","Spell1","Spell2","Attack_Delay_1","Attack_Delay_2"];
const a35: string[] = ["Racing_E_Gunner1","Racing_E_Gunner2","Racing_E_Gunner3","Expert_Archer1","Expert_Archer2","Fighting_Spirit1","Fighting_Spirit2","Sharp1","Sharp2","Fatal1","Fatal2","Spell1","Spell2","Attack_Delay_1","Attack_Delay_2"];
const a36: string[] = ["Racing_E_Ninja1","Racing_E_Ninja2","Racing_E_Ninja3","Expert_Archer1","Expert_Archer2","Fighting_Spirit1","Fighting_Spirit2","Sharp1","Sharp2","Fatal1","Fatal2","Spell1","Spell2","Attack_Delay_1","Attack_Delay_2"];
const a37: string[] = ["Racing_E_Super1","Racing_E_Super2","Racing_E_Super3","Expert_Archer1","Expert_Archer2","Fighting_Spirit1","Fighting_Spirit2","Sharp1","Sharp2","Fatal1","Fatal2","Spell1","Spell2","Attack_Delay_1","Attack_Delay_2"];
const a38: string[] = ["Racing_E_Doram1","Racing_E_Doram2","Racing_E_Doram3","Expert_Archer1","Expert_Archer2","Fighting_Spirit1","Fighting_Spirit2","Sharp1","Sharp2","Fatal1","Fatal2","Spell1","Spell2","Attack_Delay_1","Attack_Delay_2"];
const a39: string[] = ["Racing_E_Star1","Racing_E_Star2","Racing_E_Star3","Expert_Archer1","Expert_Archer2","Fighting_Spirit1","Fighting_Spirit2","Sharp1","Sharp2","Fatal1","Fatal2","Spell1","Spell2","Attack_Delay_1","Attack_Delay_2"];
const a40: string[] = ["Racing_E_Soul1","Racing_E_Soul2","Racing_E_Soul3","Expert_Archer1","Expert_Archer2","Fighting_Spirit1","Fighting_Spirit2","Sharp1","Sharp2","Fatal1","Fatal2","Spell1","Spell2","Attack_Delay_1","Attack_Delay_2"];
const a41: string[] = ["Strength5","Inteligence5","Dexterity5","Agility5","Vitality5","Luck5","Fighting_Spirit6","Fighting_Spirit7","Fighting_Spirit8","Expert_Archer3","Expert_Archer4","Expert_Archer5","Spell4","Spell5","Spell6","Skill_Delay1","Skill_Delay2","Skill_Delay3"];
const a42: string[] = ["Improve_Orb_Atk","Improve_Orb_Matk","Improve_Orb_Archer","Improve_Orb_Delay"];
const a43: string[] = ["Improve_Orb_Speed","Improve_Orb_Cast","Improve_Orb_Cri","Improve_Orb_Above"];
const a44: string[] = ["Improve_Orb_Fix","Improve_Orb_Heal","Improve_Orb_L_Vit","Improve_Orb_L_INT","Improve_Orb_L_DEX","Improve_Orb_L_STR","Improve_Orb_L_AGI","Improve_Orb_L_LUK","Improve_Orb_Health"];
const a45: string[] = ["Expert_Archer5","Spell5","Attack_Delay_4","Fatal4","Strength3","Agility3","Vitality3","Luck3"];
const a46: string[] = ["Expert_Archer5","Spell5","Attack_Delay_4","Fatal4","Inteligence3","Dexterity3","Vitality3","Luck3"];
const a47: string[] = ["Improve_Orb_Atk","Improve_Orb_Matk","Improve_Orb_Archer","Improve_Orb_Delay","Improve_Orb_Heal","Improve_Orb_L_Vit","Improve_Orb_L_INT","Improve_Orb_L_DEX","Improve_Orb_L_STR","Improve_Orb_L_AGI","Improve_Orb_L_LUK","Improve_Orb_Health","Improve_Orb_Speed","Improve_Orb_Cast","Improve_Orb_Cri","Expert_Archer5","Spell5","Attack_Delay_4","Fatal4","Strength3","Inteligence3","Dexterity3","Agility3","Vitality3","Luck3"];
const a48: string[] = ["Expert_Archer5","Spell5","Attack_Delay_4","Fatal4","Strength3","Inteligence3","Dexterity3","Agility3","Vitality3","Luck3"];
const a49: string[] = ["Improve_Orb_L_Varmundt","Expert_Archer5","Spell5","Attack_Delay_4","Fatal4","Strength3","Inteligence3","Dexterity3","Agility3","Vitality3","Luck3"];
const a50: string[] = ["Automatic_Orb18","Automatic_Orb19","Automatic_Orb20","Automatic_Orb24","Automatic_Orb25","Automatic_Orb26","Automatic_Orb27","Automatic_Orb28","Automatic_Orb29","Automatic_Orb36","Automatic_Orb46","Automatic_Orb47","Automatic_Orb48","Automatic_Orb49","Automatic_Orb50","Automatic_Orb51","Automatic_Orb52","Automatic_Orb53","Automatic_Orb54","Automatic_Orb55","Automatic_Orb56","Automatic_Orb57","Automatic_Orb58","Automatic_Orb59","Automatic_Orb60","Automatic_Orb61","Automatic_Orb62","Automatic_Orb63","Automatic_Orb64","Automatic_Orb65","Automatic_Orb66","Automatic_Orb67","Automatic_Orb68","Automatic_Orb69","Automatic_Orb70","Automatic_Orb71","Automatic_Orb72","Automatic_Orb73","Automatic_Orb74","Automatic_Orb75","Automatic_Orb76","Automatic_Orb77","Automatic_Orb78","Automatic_Orb79","Automatic_Orb80","Automatic_Orb81","Automatic_Orb82","Automatic_Orb83","Automatic_Orb84","Automatic_Orb85","Automatic_Orb86","Automatic_Orb87","Automatic_Orb88","Automatic_Orb89","Automatic_Orb90","Automatic_Orb91","Automatic_Orb92","Automatic_Orb93","Automatic_Orb95","Automatic_Orb96","Automatic_Orb99","Automatic_Orb100","Automatic_Orb101"];
const a51: string[] = ["Automatic_Orb21","Automatic_Orb22","Automatic_Orb23","Automatic_Orb38"];
const a52: string[] = ["Automatic_Orb15","Automatic_Orb16","Automatic_Orb30","Automatic_Orb37","Automatic_Orb41","Automatic_Orb42","Automatic_Orb43","Automatic_Orb44","Automatic_Orb45"];
const a53: string[] = ["Automatic_Orb39","Automatic_Orb11","Automatic_Orb12","Automatic_Orb13","Automatic_Orb14","Automatic_Orb3","Automatic_Orb4","Automatic_Orb5","Automatic_Orb6"];
const a54: string[] = ["Automatic_Orb39","Automatic_Orb11","Automatic_Orb12","Automatic_Orb13","Automatic_Orb14","Automatic_Orb3","Automatic_Orb4","Automatic_Orb7","Automatic_Orb8"];
const a55: string[] = ["Expert_Magician5","Automatic_Orb39","Automatic_Orb11","Automatic_Orb12","Automatic_Orb13","Automatic_Orb14","Automatic_Orb3","Automatic_Orb4","Automatic_Orb5","Automatic_Orb6","Automatic_Orb7","Automatic_Orb8"];
const a56: string[] = ["Spirit_Of_Star_04_CN","Spirit_Of_Star_05_CN","Spirit_Of_Star_06_CN","Spirit_Of_Star_07_CN","Expert_Fighter3","Expert_Fighter4","Expert_Fighter5","Expert_Archer3","Expert_Archer4","Expert_Archer5","Expert_Magician3","Expert_Magician4","Expert_Magician5","Spell3","Spell4","Spell5","Fatal2","Fatal3","Fatal4","Skill_Delay1","Skill_Delay2","Skill_Delay3"];
const a57: string[] = ["Expert_Fighter3","Expert_Fighter4","Expert_Fighter5","Expert_Archer3","Expert_Archer4","Expert_Archer5","Expert_Magician3","Expert_Magician4","Expert_Magician5","Spell3","Spell4","Spell5","Fatal2","Fatal3","Fatal4","Skill_Delay1","Skill_Delay2","Skill_Delay3"];
const a58: string[] = ["Bear's_Power","Runaway_Magic","Speed_Of_Light","Muscle_Fool","Hawkeye","Lucky_Day"];
const a59: string[] = ["Expert_Archer1","Expert_Archer2","Expert_Archer3","Expert_Archer4","Fighting_Spirit7","Spell5","Attack_Delay_4","Vitality2","Luck3"];
const a60: string[] = ["Expert_Archer1","Expert_Archer2","Expert_Archer3","Expert_Archer4","Fighting_Spirit7","Spell5","Attack_Delay_4"];
const a61: string[] = ["Expert_Archer3","Expert_Archer4","Expert_Archer5","Fighting_Spirit5","Fighting_Spirit6","Fighting_Spirit7","Spell3","Spell4","Spell5","Fatal2","Fatal3","Sharp3","Sharp4"];
const a62: string[] = ["Gh_md_agi","Gh_md_str","Gh_md_dex","Gh_md_int","Gh_md_vit","Gh_md_luk"];
const a63: string[] = ["Expert_Archer4","Expert_Archer5","Fighting_Spirit6","Fighting_Spirit7","Spell4","Spell5","Fatal2","Fatal3","Sharp3","Sharp4","Sharp5"];
const a64: string[] = ["Strength3","Strength4","Strength5","Inteligence3","Inteligence4","Inteligence5","Dexterity3","Dexterity4","Dexterity5","Agility3","Agility4","Agility5","Vitality3","Vitality4","Vitality5","Luck3","Luck4","Luck5"];
const a65: string[] = ["Fatal3","Attack_Delay_3","Spell4","Expert_Archer3","Strength3","Inteligence3","Dexterity3","Agility3","Vitality3","Luck3"];
const a66: string[] = ["Expert_Archer4","Expert_Archer5","Expert_Archer6","Expert_Archer7","Expert_Archer8","Expert_Archer9","Expert_Archer10","Fighting_Spirit4","Fighting_Spirit5","Fighting_Spirit6","Fighting_Spirit7","Fighting_Spirit8","Fighting_Spirit9","Fighting_Spirit10","Spell4","Spell5","Spell6","Strength4","Strength5","Strength6","Inteligence4","Inteligence5","Inteligence6","Dexterity4","Dexterity5","Dexterity6","Agility4","Agility5","Agility6","Vitality4","Vitality5","Vitality6","Luck4","Luck5","Luck6"];
const a67: string[] = ["Critical2","Critical3","Critical4","Fatal1","Fatal2","Fatal3","Expert_Archer1","Expert_Archer2","Expert_Archer3","Matk1","Matk2","Matk3","Attack_Delay_1","Attack_Delay_2","Attack_Delay_3","Skill_Delay1","Skill_Delay2","Skill_Delay3","Dodge1","Dodge2","Dodge3"];
const a68: string[] = ["Critical2","Critical3","Fatal1","Fatal2","Expert_Archer1","Expert_Archer2","Matk1","Matk2","Attack_Delay_1","Attack_Delay_2","Skill_Delay1","Skill_Delay2","Dodge1","Dodge2"];
const a69: string[] = ["Expert_Archer1","Expert_Archer2","Expert_Archer3","Fighting_Spirit1","Fighting_Spirit2","Fighting_Spirit3","Sharp1","Sharp2","Sharp3","Strength1","Strength2","Strength3","Inteligence1","Inteligence2","Inteligence3","Dexterity1","Dexterity2","Dexterity3","Agility1","Agility2","Agility3","Vitality1","Vitality2","Vitality3","Luck1","Luck2","Luck3"];
const a70: string[] = ["Atk1","Atk2","Atk3","Fighting_Spirit1","Fighting_Spirit2","Fighting_Spirit3"];
const a71: string[] = ["Strength1","Inteligence1","Dexterity1","Agility1","Vitality1","Luck1"];
const a72: string[] = ["Fighting_Spirit1","Expert_Archer1","Spell1","Attack_Delay_1","Fatal1","Strength1","Inteligence1","Dexterity1","Agility1","Vitality1","Luck1"];
const a73: string[] = ["Tenacity2","Tenacity3","Tenacity4","Tenacity5","Tenacity6","Tenacity7","Tenacity8","Tenacity9","Tenacity10","Acute2","Acute3","Acute4","Acute5","Acute6","Acute7","Acute8","Acute9","Acute10","Mettle2","Mettle3","Mettle4","Mettle5","Mettle6","Mettle7","Mettle8","Mettle9","Mettle10","MasterArcher2","MasterArcher3","MasterArcher4","MasterArcher5","MasterArcher6","MasterArcher7","MasterArcher8","MasterArcher9","MasterArcher10","MagicEessence2","MagicEessence3","MagicEessence4","MagicEessence5","MagicEessence6","MagicEessence7","MagicEessence8","MagicEessence9","MagicEessence10","Adamatine2","Adamatine3","Adamatine4","Adamatine5","Adamatine6","Adamatine7","Adamatine8","Adamatine9","Adamatine10"];
const a74: string[] = ["Strength1","Strength2","Strength3","Strength4","Strength5","Inteligence1","Inteligence2","Inteligence3","Inteligence4","Inteligence5","Dexterity1","Dexterity2","Dexterity3","Dexterity4","Dexterity5","Agility1","Agility2","Agility3","Agility4","Agility5","Vitality1","Vitality2","Vitality3","Vitality4","Vitality5","Luck1","Luck2","Luck3","Luck4","Luck5"];
const a75: string[] = ["Tenacity2","Tenacity3","Tenacity4","Tenacity5","Tenacity6","Tenacity7","Tenacity8","Tenacity9","Tenacity10","Acute2","Acute3","Acute4","Acute5","Acute6","Acute7","Acute8","Acute9","Acute10","Mettle2","Mettle3","Mettle4","Mettle5","Mettle6","Mettle7","Mettle8","Mettle9","Mettle10","MasterArcher2","MasterArcher3","MasterArcher4","MasterArcher5","MasterArcher6","MasterArcher7","MasterArcher8","MasterArcher9","MasterArcher10","MagicEessence2","MagicEessence3","MagicEessence4","MagicEessence5","MagicEessence6","MagicEessence7","MagicEessence8","MagicEessence9","MagicEessence10","Adamatine2","Adamatine3","Adamatine4","Adamatine5","Adamatine6","Adamatine7","Adamatine8","Adamatine9","Adamatine10","Expert_Archer1","Expert_Archer2","Expert_Archer3","Expert_Archer4","Sharp1","Sharp2","Sharp3","Sharp4","Spell1","Spell2","Spell3","Spell4","Attack_Delay_1","Attack_Delay_2","Attack_Delay_3","Attack_Delay_4"];
const a76: string[] = ["Time_Jewely_Str_1","Time_Jewely_Str_2","Time_Jewely_Str_3","Time_Jewely_Agi_1","Time_Jewely_Agi_2","Time_Jewely_Agi_3","Time_Jewely_Luk_1","Time_Jewely_Luk_2","Time_Jewely_Luk_3","Time_Jewely_Vit_1","Time_Jewely_Vit_2","Time_Jewely_Vit_3","Time_Jewely_Int_1","Time_Jewely_Int_2","Time_Jewely_Int_3","Time_Jewely_Dex_1","Time_Jewely_Dex_2","Time_Jewely_Dex_3","Strength1","Strength2","Strength3","Strength4","Strength5","Inteligence1","Inteligence2","Inteligence3","Inteligence4","Inteligence5","Dexterity1","Dexterity2","Dexterity3","Dexterity4","Dexterity5","Agility1","Agility2","Agility3","Agility4","Agility5","Vitality1","Vitality2","Vitality3","Vitality4","Vitality5","Luck1","Luck2","Luck3","Luck4","Luck5"];
const a77: string[] = ["Seyren_Memory","Harword_Memory","Eremes_Memory","Katrinn_Memory","Magaleta_Memory","Shecil_Memory","Randel_Memory","Flamel_Memory","Gertie_Memory","Celia_Memory","Chen_Memory","Tren_Memory","Alpho_Memory"];
const a78: string[] = ["Expert_Archer1","Expert_Archer2","Expert_Archer3","Fighting_Spirit4","Fighting_Spirit5","Fighting_Spirit6","Sharp1","Sharp2","Sharp3","Spell1","Spell2","Spell3","Fatal1","Fatal2","Fatal3"];
const a79: string[] = ["MHP1","MHP2","MHP3","MHP4","Strength1","Strength2","Strength3","Strength4","Inteligence1","Inteligence2","Inteligence3","Inteligence4","Dexterity1","Dexterity2","Dexterity3","Dexterity4","Agility1","Agility2","Agility3","Agility4","Vitality1","Vitality2","Vitality3","Vitality4","Luck1","Luck2","Luck3","Luck4"];
const a80: string[] = ["MHP1","MHP2","MHP3","MHP4","Neev_STR_1","Neev_STR_2","Neev_DEX_1","Neev_DEX_2","Neev_INT_1","Neev_INT_2","Neev_LUK_1","Neev_LUK_2","Neev_AGI_1","Neev_AGI_2","Neev_VIT_1","Neev_VIT_2"];
const a81: string[] = ["HP300","HP400","HP500","SP50","SP75","SP100","Strength1","Strength2","Strength3","Strength4","Inteligence1","Inteligence2","Inteligence3","Inteligence4","Dexterity1","Dexterity2","Dexterity3","Dexterity4","Agility1","Agility2","Agility3","Agility4","Luck1","Luck2","Luck3","Luck4","Vitality1","Vitality2","Vitality3","Vitality4"];
const a82: string[] = ["Neev_STR_1","Neev_STR_2","Neev_STR_3","Neev_DEX_1","Neev_DEX_2","Neev_DEX_3","Neev_INT_1","Neev_INT_2","Neev_INT_3","Neev_LUK_1","Neev_LUK_2","Neev_LUK_3","Neev_AGI_1","Neev_AGI_2","Neev_AGI_3","Neev_VIT_1","Neev_VIT_2","Neev_VIT_3"];
const a83: string[] = ["S_Str","S_Agi","S_Vital","S_Int","S_Dex","S_Luck"];
const a84: string[] = ["Expert_Archer2","Expert_Archer3","Fighting_Spirit2","Fighting_Spirit3","Spell2","Spell3","Sharp2","Sharp3","Matk1","Matk2","S_Str","S_Agi","S_Vital","S_Int","S_Dex","S_Luck","Strength1","Strength2","Inteligence1","Inteligence2","Dexterity1","Dexterity2","Agility1","Agility2","Vitality1","Vitality2","Luck1","Luck2"];
const a85: string[] = ["Tha_Anger_1","Tha_Anger_2","Tha_Anger_3","Tha_Anger_4","Tha_Anger_5","Tha_Horror_1","Tha_Horror_2","Tha_Horror_3","Tha_Horror_4","Tha_Horror_5","Tha_Resent_1","Tha_Resent_2","Tha_Resent_3","Tha_Resent_4","Tha_Resent_5","Tha_Regret_1","Tha_Regret_2","Tha_Regret_3","Tha_Regret_4","Tha_Regret_5"];
const a86: string[] = ["Tha_Wrath_1","Tha_Wrath_2","Tha_Wrath_3","Tha_Wrath_4","Tha_Wrath_5","Tha_Majesty_1","Tha_Majesty_2","Tha_Majesty_3","Tha_Majesty_4","Tha_Majesty_5"];
const a87: string[] = ["Critical5","Critical7","Critical10","MHP3","MHP5","SP100","SP150","Strength6","Strength7","Strength8","Inteligence6","Inteligence7","Inteligence8","Dexterity6","Dexterity7","Dexterity8","Agility6","Agility7","Agility8","Vitality6","Vitality7","Vitality8","Luck6","Luck7","Luck8"];
const a88: string[] = ["Cassock_Str","Cassock_Agi","Cassock_Vit","Cassock_Dex","Cassock_Int","Cassock_Luk","Fighting_Spirit5","Fighting_Spirit6","Spell4","Spell5","Expert_Archer4","Expert_Archer5","Sharp4","Sharp5","Critical5","Critical7","Critical10","MHP3","MHP5","SP100","SP150","Strength6","Strength7","Strength8","Inteligence6","Inteligence7","Inteligence8","Dexterity6","Dexterity7","Dexterity8","Agility6","Agility7","Agility8","Vitality6","Vitality7","Vitality8","Luck6","Luck7","Luck8"];
const a89: string[] = ["Tha_Empatize_1","Tha_Empatize_2","Tha_Empatize_3","Tha_Empatize_4","Tha_Empatize_5","Tha_Happy_1","Tha_Happy_2","Tha_Happy_3","Tha_Happy_4","Tha_Happy_5","Tha_Comfort_1","Tha_Comfort_2","Tha_Comfort_3","Tha_Comfort_4","Tha_Comfort_5","Tha_Console_1","Tha_Console_2","Tha_Console_3","Tha_Console_4","Tha_Console_5"];
const a90: string[] = ["Tha_demigod_1","Tha_demigod_2","Tha_demigod_3","Tha_demigod_4","Tha_demigod_5","Tha_Antigod_1","Tha_Antigod_2","Tha_Antigod_3","Tha_Antigod_4","Tha_Antigod_5"];
const a91: string[] = ["Neev_STR_1","Neev_STR_2","Neev_STR_3","Neev_DEX_1","Neev_DEX_2","Neev_DEX_3","Neev_INT_1","Neev_INT_2","Neev_INT_3","Neev_LUK_1","Neev_LUK_2","Neev_LUK_3","Neev_AGI_1","Neev_AGI_2","Neev_AGI_3","Neev_VIT_1","Neev_VIT_2","Neev_VIT_3","Fighting_Spirit4","Fighting_Spirit5","Spell3","Spell4","Expert_Archer1","Expert_Archer2","Critical2","Critical3","MHP3","MHP4","Dodge1","Dodge2","Strength1","Strength2","Strength3","Inteligence1","Inteligence2","Inteligence3","Dexterity1","Dexterity2","Dexterity3","Agility1","Agility2","Agility3","Vitality1","Vitality2","Vitality3","Luck1","Luck2","Luck3"];
const a92: string[] = ["[Event]_Seyren's Memory","[Event]_Howard's Memory","[Event]_Eremes's Memory","[Event]_Kathryne's Memory","[Event]_Margaretha's Memory","[Event]_Cecil's Memory","[Event]_Randel's Memory","[Event]_Flamel's Memory","[Event]_Gertie's Memory","[Event]_Celia's Memory","[Event]_Chen's Memory","[Event]_Trentini's Memory","[Event]_Alphoccio's Memory"];
const a93: string[] = ["Expert_Archer1","Expert_Archer2","Expert_Archer3","Expert_Archer4","Expert_Archer5","Expert_Fighter1","Expert_Fighter2","Expert_Fighter3","Expert_Fighter4","Expert_Fighter5","Expert_Magician1","Expert_Magician2","Expert_Magician3","Expert_Magician4","Expert_Magician5"];
const a94: string[] = ["aegis_313347","aegis_313349","aegis_313351","aegis_313353","aegis_313355","aegis_313357"];
const a95: string[] = ["Spell4","Spell5","Expert_Archer4","Expert_Archer5","Fighting_Spirit6","Fighting_Spirit7","Sharp4","Sharp5","Fatal2","Fatal3"];
const a96: string[] = ["aegis_313348","aegis_313350","aegis_313352","aegis_313354","aegis_313356","aegis_313358"];
const a97: string[] = ["Battle_Pass_ATK","Battle_Pass_MATK","Battle_Pass_Magical Force","Battle_Pass_Attacker Force","Battle_Pass_Range Force","Battle_Pass_Critical Force","Battle_Pass_Global Cooldown"];
const a98: string[] = ["Essence_of_Sin_Fate_Lv1","Essence_of_Sin_Fate_Lv2","Essence_of_Sin_Fate_Lv3"];
const a99: string[] = ["Acute2","Acute3","Acute4","Acute5","Acute6","Acute7","Acute8","Acute9","Acute10","Tenacity2","Tenacity3","Tenacity4","Tenacity5","Tenacity6","Tenacity7","Tenacity8","Tenacity9","Tenacity10","MasterArcher2","MasterArcher3","MasterArcher4","MasterArcher5","MasterArcher6","MasterArcher7","MasterArcher8","MasterArcher9","MasterArcher10","Mettle2","Mettle3","Mettle4","Mettle5","Mettle6","Mettle7","Mettle8","Mettle9","Mettle10","MagicEessence2","MagicEessence3","MagicEessence4","MagicEessence5","MagicEessence6","MagicEessence7","MagicEessence8","MagicEessence9","MagicEessence10","Adamatine2","Adamatine3","Adamatine4","Adamatine5","Adamatine6","Adamatine7","Adamatine8","Adamatine9","Adamatine10"];
const a100: string[] = ["Expert_Fighter3","Expert_Fighter5","Expert_Archer3","Expert_Archer5","Expert_Magician3","Expert_Magician5","Spell3","Spell5","Attack_Delay_2","Attack_Delay_4"];
const a101: string[] = ["Star_Cluster_Of_Pow1","Star_Cluster_Of_Pow2","Star_Cluster_Of_Pow3","Star_Cluster_Of_Sta1","Star_Cluster_Of_Sta2","Star_Cluster_Of_Sta3","Star_Cluster_Of_Con1","Star_Cluster_Of_Con2","Star_Cluster_Of_Con3","Star_Cluster_Of_Crt1","Star_Cluster_Of_Crt2","Star_Cluster_Of_Crt3","Star_Cluster_Of_Spl1","Star_Cluster_Of_Spl2","Star_Cluster_Of_Spl3","Star_Cluster_Of_Wis1","Star_Cluster_Of_Wis2","Star_Cluster_Of_Wis3"];
const a102: string[] = ["Nebula_Of_FS1","Nebula_Of_FS2","Nebula_Of_FS3","Nebula_Of_EA1","Nebula_Of_EA2","Nebula_Of_EA3","Nebula_Of_SH1","Nebula_Of_SH2","Nebula_Of_SH3","Nebula_Of_SP1","Nebula_Of_SP2","Nebula_Of_SP3","Nebula_Of_HP1","Nebula_Of_HP2","Nebula_Of_HP3"];
const a103: string[] = ["Strength3","Strength4","Strength5","Inteligence3","Inteligence4","Inteligence5","Dexterity2","Dexterity3","Dexterity4","Agility3","Agility4","Agility5","Vitality3","Vitality4","Vitality5"];
const a104: string[] = ["Strength2","Strength3","Strength4","Strength5","Inteligence2","Inteligence3","Inteligence4","Inteligence5","Dexterity2","Dexterity3","Dexterity4","Dexterity5","Agility2","Agility3","Agility4","Agility5","Vitality2","Vitality3","Vitality4","Vitality5","Luck2","Luck3","Luck4","Luck5","Neev_STR_1","Neev_DEX_1","Neev_INT_1","Neev_LUK_1","Neev_AGI_1","Neev_VIT_1"];
const a105: string[] = ["Gray_Melee1","Gray_Melee2","Gray_Melee3","Gray_Range1","Gray_Range2","Gray_Range3","Gray_Magic1","Gray_Magic2","Gray_Magic3","Gray_Fight1","Gray_Fight2","Gray_Fight3"];
const a106: string[] = ["Tenacity1","Tenacity2","Tenacity3","Acute1","Acute2","Acute3","Mettle1","Mettle2","Mettle3","MasterArcher1","MasterArcher2","MasterArcher3","MagicEessence1","MagicEessence2","MagicEessence3","Adamatine1","Adamatine2","Adamatine3"];
const a107: string[] = ["Thanos_Melee1","Thanos_Melee2","Thanos_Melee3","Thanos_Range1","Thanos_Range2","Thanos_Range3","Thanos_Magic1","Thanos_Magic2","Thanos_Magic3","Thanos_Fight1","Thanos_Fight2","Thanos_Fight3"];
const a108: string[] = ["Expert_Archer3","Expert_Archer4","Expert_Archer5","Expert_Fighter3","Expert_Fighter4","Expert_Fighter5","Expert_Magician3","Expert_Magician4","Expert_Magician5","Spell3","Spell4","Spell5","Attack_Delay_2","Attack_Delay_3","Attack_Delay_4"];
const a109: string[] = ["Star_Cluster_Of_Str1","Star_Cluster_Of_Str2","Star_Cluster_Of_Str3","Star_Cluster_Of_Str4","Star_Cluster_Of_Str5","Star_Cluster_Of_Luk1","Star_Cluster_Of_Luk2","Star_Cluster_Of_Luk3","Star_Cluster_Of_Luk4","Star_Cluster_Of_Luk5","Star_Cluster_Of_Int1","Star_Cluster_Of_Int2","Star_Cluster_Of_Int3","Star_Cluster_Of_Int4","Star_Cluster_Of_Int5","Star_Cluster_Of_Res1","Star_Cluster_Of_Res2","Star_Cluster_Of_Res3","Star_Cluster_Of_Res4","Star_Cluster_Of_Res5"];
const a110: string[] = ["Fighting_Spirit4","Fighting_Spirit5","Spell3","Spell4","Expert_Archer3","Expert_Archer4","Sharp3","Sharp4","Star_Of_Mettle1","Star_Of_Mettle2","Star_Of_Mettle3","Star_Of_Mettle4","Star_Of_Mettle5","Star_Of_MasterArcher1","Star_Of_MasterArcher2","Star_Of_MasterArcher3","Star_Of_MasterArcher4","Star_Of_MasterArcher5","Star_Of_Sharp1","Star_Of_Sharp2","Star_Of_Sharp3","Star_Of_Sharp4","Star_Of_Sharp5","Star_Of_Spell1","Star_Of_Spell2","Star_Of_Spell3","Star_Of_Spell4","Star_Of_Spell5","Star_Of_Speed1","Star_Of_Speed2","Star_Of_Speed3","Star_Of_Speed4","Star_Of_Speed5","Star_Of_Vital1","Star_Of_Vital2","Star_Of_Vital3","Star_Of_Vital4","Star_Of_Vital5"];
const a111: string[] = ["Spell3","Spell4","Expert_Archer3","Expert_Archer4","Sharp3","Sharp4","Hit_Plus3","Hit_Plus4","Signet_Of_Pow1","Signet_Of_Pow2","Signet_Of_Pow3","Signet_Of_Pow4","Signet_Of_Pow5","Signet_Of_Con1","Signet_Of_Con2","Signet_Of_Con3","Signet_Of_Con4","Signet_Of_Con5","Signet_Of_Spl1","Signet_Of_Spl2","Signet_Of_Spl3","Signet_Of_Spl4","Signet_Of_Spl5","Signet_Of_Sta1","Signet_Of_Sta2","Signet_Of_Sta3","Signet_Of_Sta4","Signet_Of_Sta5","Signet_Of_Crt1","Signet_Of_Crt2","Signet_Of_Crt3","Signet_Of_Crt4","Signet_Of_Crt5"];
const a112: string[] = ["Token_Of_Life"];
const a113: string[] = ["Life_of_Spring_Pow","Life_of_Spring_Sta","Life_of_Spring_Crt","Life_of_Spring_1","Life_of_Spring_2","Life_of_Spring_3","Life_of_Spring_4","Life_of_Spring_5","Life_of_Spring_6","Life_of_Spring_7","Life_of_Spring_8","Life_of_Spring_9","Life_of_Spring_10","Life_of_Spring_11","Life_of_Spring_12","Life_of_Spring_13","Life_of_Spring_14","Life_of_Spring_15","Life_of_Spring_16","Life_of_Spring_17","Life_of_Spring_18","Life_of_Spring_19","Life_of_Spring_20"];
const a114: string[] = ["Physical_Fruit_1","Physical_Fruit_2","Physical_Fruit_3","Physical_Fruit_4","Physical_Fruit_5","Physical_Fruit_6","Physical_Fruit_7","Physical_Fruit_8","Physical_Fruit_9","Physical_Fruit_10","Physical_Fruit_11","Physical_Fruit_12","Physical_Fruit_13","Physical_Fruit_14","Physical_Fruit_15","Physical_Fruit_16","Physical_Fruit_17","Physical_Fruit_18","Physical_Fruit_19","Physical_Fruit_20"];
const a115: string[] = ["Physical_Seed_1","Physical_Seed_2","Physical_Seed_3","Physical_Seed_4","Physical_Seed_5","Physical_Seed_6","Physical_Seed_7","Physical_Seed_8","Physical_Seed_9","Physical_Seed_10","Physical_Leaf_1","Physical_Leaf_2","Physical_Leaf_3","Physical_Leaf_4","Physical_Leaf_5","Physical_Flower_1","Physical_Flower_2","Physical_Flower_3","Physical_Flower_4","Physical_Flower_5"];
const a116: string[] = ["Life_of_Summer_Con","Life_of_Summer_Sta","Life_of_Summer_Crt","Life_of_Summer_1","Life_of_Summer_2","Life_of_Summer_3","Life_of_Summer_4","Life_of_Summer_5","Life_of_Summer_6","Life_of_Summer_7","Life_of_Summer_8","Life_of_Summer_9","Life_of_Summer_10","Life_of_Summer_11","Life_of_Summer_12","Life_of_Summer_13","Life_of_Summer_14","Life_of_Summer_15","Life_of_Summer_16","Life_of_Summer_17","Life_of_Summer_18","Life_of_Summer_19","Life_of_Summer_20"];
const a117: string[] = ["Life_of_Autumn_Spl","Life_of_Autumn_Sta","Life_of_Autumn_Wis","Life_of_Autumn_1","Life_of_Autumn_2","Life_of_Autumn_3","Life_of_Autumn_4","Life_of_Autumn_5","Life_of_Autumn_6","Life_of_Autumn_7","Life_of_Autumn_8","Life_of_Autumn_9","Life_of_Autumn_10","Life_of_Autumn_11","Life_of_Autumn_12","Life_of_Autumn_13","Life_of_Autumn_14","Life_of_Autumn_15","Life_of_Autumn_16","Life_of_Autumn_17","Life_of_Autumn_18","Life_of_Autumn_19","Life_of_Autumn_20"];
const a118: string[] = ["Magical_Fruit_1","Magical_Fruit_2","Magical_Fruit_3","Magical_Fruit_4","Magical_Fruit_5","Magical_Fruit_6","Magical_Fruit_7","Magical_Fruit_8","Magical_Fruit_9","Magical_Fruit_10","Magical_Fruit_11","Magical_Fruit_12","Magical_Fruit_13","Magical_Fruit_14","Magical_Fruit_15","Magical_Fruit_16","Magical_Fruit_17","Magical_Fruit_18","Magical_Fruit_19","Magical_Fruit_20"];
const a119: string[] = ["Magical_Seed_1","Magical_Seed_2","Magical_Seed_3","Magical_Seed_4","Magical_Seed_5","Magical_Seed_6","Magical_Seed_7","Magical_Seed_8","Magical_Seed_9","Magical_Seed_10","Magical_Leaf_1","Magical_Leaf_2","Magical_Leaf_3","Magical_Leaf_4","Magical_Leaf_5","Magical_Flower_1","Magical_Flower_2","Magical_Flower_3","Magical_Flower_4","Magical_Flower_5"];
const a120: string[] = ["Life_of_Winter_Pow","Life_of_Winter_Con","Life_of_Winter_Crt","Life_of_Winter_1","Life_of_Winter_2","Life_of_Winter_3","Life_of_Winter_4","Life_of_Winter_5","Life_of_Winter_6","Life_of_Winter_7","Life_of_Winter_8","Life_of_Winter_9","Life_of_Winter_10","Life_of_Winter_11","Life_of_Winter_12","Life_of_Winter_13","Life_of_Winter_14","Life_of_Winter_15","Life_of_Winter_16","Life_of_Winter_17","Life_of_Winter_18","Life_of_Winter_19","Life_of_Winter_20"];
const a121: string[] = ["Life_of_Spring_1","Life_of_Spring_2","Life_of_Spring_3","Life_of_Spring_4","Life_of_Spring_5","Life_of_Spring_6","Life_of_Spring_7","Life_of_Spring_8","Life_of_Spring_9","Life_of_Spring_10","Life_of_Spring_11","Life_of_Spring_12","Life_of_Spring_13","Life_of_Spring_14","Life_of_Spring_15"];
const a122: string[] = ["Physical_Fruit_1","Physical_Fruit_2","Physical_Fruit_3","Physical_Fruit_4","Physical_Fruit_5","Physical_Fruit_6","Physical_Fruit_7","Physical_Fruit_8","Physical_Fruit_9","Physical_Fruit_10","Physical_Fruit_11","Physical_Fruit_12","Physical_Fruit_13","Physical_Fruit_14","Physical_Fruit_15"];
const a123: string[] = ["Physical_Seed_1","Physical_Seed_2","Physical_Seed_3","Physical_Seed_4","Physical_Seed_5","Physical_Seed_6","Physical_Seed_7","Physical_Seed_8","Physical_Seed_9","Physical_Seed_10","Physical_Leaf_1","Physical_Leaf_2","Physical_Leaf_3","Physical_Leaf_4","Physical_Leaf_5"];
const a124: string[] = ["Life_of_Summer_1","Life_of_Summer_2","Life_of_Summer_3","Life_of_Summer_4","Life_of_Summer_5","Life_of_Summer_6","Life_of_Summer_7","Life_of_Summer_8","Life_of_Summer_9","Life_of_Summer_10","Life_of_Summer_11","Life_of_Summer_12","Life_of_Summer_13","Life_of_Summer_14","Life_of_Summer_15"];
const a125: string[] = ["Life_of_Autumn_1","Life_of_Autumn_2","Life_of_Autumn_3","Life_of_Autumn_4","Life_of_Autumn_5","Life_of_Autumn_6","Life_of_Autumn_7","Life_of_Autumn_8","Life_of_Autumn_9","Life_of_Autumn_10","Life_of_Autumn_11","Life_of_Autumn_12","Life_of_Autumn_13","Life_of_Autumn_14","Life_of_Autumn_15"];
const a126: string[] = ["Magical_Fruit_1","Magical_Fruit_2","Magical_Fruit_3","Magical_Fruit_4","Magical_Fruit_5","Magical_Fruit_6","Magical_Fruit_7","Magical_Fruit_8","Magical_Fruit_9","Magical_Fruit_10","Magical_Fruit_11","Magical_Fruit_12","Magical_Fruit_13","Magical_Fruit_14","Magical_Fruit_15"];
const a127: string[] = ["Magical_Seed_1","Magical_Seed_2","Magical_Seed_3","Magical_Seed_4","Magical_Seed_5","Magical_Seed_6","Magical_Seed_7","Magical_Seed_8","Magical_Seed_9","Magical_Seed_10","Magical_Leaf_1","Magical_Leaf_2","Magical_Leaf_3","Magical_Leaf_4","Magical_Leaf_5"];
const a128: string[] = ["Life_of_Winter_1","Life_of_Winter_2","Life_of_Winter_3","Life_of_Winter_4","Life_of_Winter_5","Life_of_Winter_6","Life_of_Winter_7","Life_of_Winter_8","Life_of_Winter_9","Life_of_Winter_10","Life_of_Winter_11","Life_of_Winter_12","Life_of_Winter_13","Life_of_Winter_14","Life_of_Winter_15"];
const a129: string[] = ["Wolf_Orb_Force","Wolf_Orb_Skill_1","Wolf_Orb_Skill_2","Wolf_Orb_Skill_3","Wolf_Orb_Skill_4","Wolf_Orb_Skill_5","Wolf_Orb_Skill_6","Wolf_Orb_Skill_7","Wolf_Orb_Skill_8","Wolf_Orb_Skill_9","Wolf_Orb_Skill_10","Wolf_Orb_Skill_11","Wolf_Orb_Skill_12","Wolf_Orb_Skill_13","Wolf_Orb_Skill_14","Wolf_Orb_Skill_15","Wolf_Orb_Skill_16","Wolf_Orb_Skill_17","Wolf_Orb_Skill_18","Wolf_Orb_Skill_19","Wolf_Orb_Skill_20","Wolf_Orb_Skill_21","Wolf_Orb_Skill_22","Wolf_Orb_Skill_23","Wolf_Orb_Skill_24","Wolf_Orb_Skill_25","Wolf_Orb_Skill_26","Wolf_Orb_Skill_27","Wolf_Orb_Skill_28","Wolf_Orb_Skill_29","Wolf_Orb_Skill_30","Wolf_Orb_Skill_31","Wolf_Orb_Skill_32","Wolf_Orb_Skill_33","Wolf_Orb_Skill_34","Wolf_Orb_Skill_35","Wolf_Orb_Skill_36","Wolf_Orb_Skill_37","Wolf_Orb_Skill_38","Wolf_Orb_Skill_39","Wolf_Orb_Skill_40","Wolf_Orb_Skill_41","Wolf_Orb_Skill_42","Wolf_Orb_Skill_43","Wolf_Orb_Skill_44","Wolf_Orb_Skill_45","Wolf_Orb_Skill_46","Wolf_Orb_Skill_47","Wolf_Orb_Skill_48","Wolf_Orb_Skill_50","Wolf_Orb_Skill_51","Wolf_Orb_Skill_52","Wolf_Orb_Skill_53","Wolf_Orb_Skill_54"];
const a130: string[] = ["Wolf_Orb_Str_1","Wolf_Orb_Str_2","Wolf_Orb_Str_3","Wolf_Orb_Dex_1","Wolf_Orb_Dex_2","Wolf_Orb_Dex_3","Wolf_Orb_Agi_1","Wolf_Orb_Agi_2","Wolf_Orb_Agi_3","Wolf_Orb_Int_1","Wolf_Orb_Int_2","Wolf_Orb_Int_3","Wolf_Orb_Vit_1","Wolf_Orb_Vit_2","Wolf_Orb_Vit_3","Wolf_Orb_luk_1","Wolf_Orb_luk_2","Wolf_Orb_luk_3","Wolf_Orb_Ran_1","Wolf_Orb_Ran_2","Wolf_Orb_Ran_3","Wolf_Orb_War_1","Wolf_Orb_War_2","Wolf_Orb_War_3","Wolf_Orb_Mag_1","Wolf_Orb_Mag_2","Wolf_Orb_Mag_3","Wolf_Orb_S_Delay"];
const a131: string[] = ["Wolf_Orb_Str_1","Wolf_Orb_Str_2","Wolf_Orb_Dex_1","Wolf_Orb_Dex_2","Wolf_Orb_Agi_1","Wolf_Orb_Agi_2","Wolf_Orb_Int_1","Wolf_Orb_Int_2","Wolf_Orb_Vit_1","Wolf_Orb_Vit_2","Wolf_Orb_luk_1","Wolf_Orb_luk_2","Wolf_Orb_Ran_1","Wolf_Orb_Ran_2","Wolf_Orb_War_1","Wolf_Orb_War_2","Wolf_Orb_Mag_1","Wolf_Orb_Mag_2"];
const a132: string[] = ["Wolf_Orb_P_Full_1","Wolf_Orb_P_Full_2","Wolf_Orb_P_Full_3"];
const a133: string[] = ["Wolf_Orb_Speed_1","Wolf_Orb_Speed_2","Wolf_Orb_Speed_3","Wolf_Orb_Caster_1","Wolf_Orb_Caster_2","Wolf_Orb_Caster_3","Wolf_Orb_Critical_1","Wolf_Orb_Critical_2","Wolf_Orb_Critical_3","Wolf_Orb_Guide_1","Wolf_Orb_Guide_2","Wolf_Orb_Guide_3"];
const a134: string[] = ["Wolf_Orb_Str_1","Wolf_Orb_Str_2","Wolf_Orb_Str_3","Wolf_Orb_Dex_1","Wolf_Orb_Dex_2","Wolf_Orb_Dex_3","Wolf_Orb_Agi_1","Wolf_Orb_Agi_2","Wolf_Orb_Agi_3","Wolf_Orb_Int_1","Wolf_Orb_Int_2","Wolf_Orb_Int_3","Wolf_Orb_Vit_1","Wolf_Orb_Vit_2","Wolf_Orb_Vit_3","Wolf_Orb_luk_1","Wolf_Orb_luk_2","Wolf_Orb_luk_3"];
const a135: string[] = ["Wolf_Orb_Un_Vit","Wolf_Orb_Sp_Int","Wolf_Orb_Fi_Dex","Wolf_Orb_Ov_Str","Wolf_Orb_Fa_Agi","Wolf_Orb_Lu_Luk"];
const a136: string[] = ["Wolf_Orb_F_Cast_1","Wolf_Orb_F_Cast_2","Wolf_Orb_F_Cast_3","Wolf_Orb_M_F_1","Wolf_Orb_M_F_2","Wolf_Orb_M_F_3","Wolf_Orb_P_F_1","Wolf_Orb_P_F_2","Wolf_Orb_P_F_3"];
const a137: string[] = ["Wolf_Orb_Hp_1","Wolf_Orb_Hp_2","Wolf_Orb_Hp_3","Wolf_Orb_Sp_1","Wolf_Orb_Sp_2","Wolf_Orb_Sp_3","Wolf_Orb_Robust_1","Wolf_Orb_Robust_2","Wolf_Orb_Robust_3"];
const a138: string[] = ["Wolf_Orb_E_Archer_1","Wolf_Orb_E_Archer_2","Wolf_Orb_E_Archer_3","Wolf_Orb_E_Archer_4","Wolf_Orb_A_Delay_2","Wolf_Orb_A_Delay_3","Wolf_Orb_A_Delay_4","Wolf_Orb_Fatal_1","Wolf_Orb_Fatal_2","Wolf_Orb_Fatal_3","Wolf_Orb_Fatal_4","Wolf_Orb_F_Spirit_1","Wolf_Orb_F_Spirit_2","Wolf_Orb_F_Spirit_3","Wolf_Orb_F_Spirit_4","Wolf_Orb_Spell_1","Wolf_Orb_Spell_2","Wolf_Orb_Spell_3","Wolf_Orb_Spell_4","Wolf_Orb_A_Force"];
const a139: string[] = ["Wolf_Orb_E_Archer_1","Wolf_Orb_E_Archer_2","Wolf_Orb_E_Archer_3","Wolf_Orb_E_Archer_4","Wolf_Orb_A_Delay_2","Wolf_Orb_A_Delay_3","Wolf_Orb_A_Delay_4","Wolf_Orb_Fatal_1","Wolf_Orb_Fatal_2","Wolf_Orb_Fatal_3","Wolf_Orb_Fatal_4","Wolf_Orb_F_Spirit_1","Wolf_Orb_F_Spirit_2","Wolf_Orb_F_Spirit_3","Wolf_Orb_F_Spirit_4","Wolf_Orb_Spell_1","Wolf_Orb_Spell_2","Wolf_Orb_Spell_3","Wolf_Orb_Spell_4"];
const a140: string[] = ["Expert_Magician1","Expert_Magician2","Expert_Magician3","Expert_Magician4","Expert_Magician5","Expert_Fighter1","Expert_Fighter2","Expert_Fighter3","Expert_Fighter4","Expert_Fighter5","Expert_Archer1","Expert_Archer2","Expert_Archer3","Expert_Archer4","Expert_Archer5","Fatal1","Fatal2","Fatal3","Fatal4","Attack_Delay_1","Attack_Delay_2","Attack_Delay_3","Attack_Delay_4","Attack_Delay_5","Spell1","Spell2","Spell3","Spell4","Spell5"];
const a141: string[] = ["Expert_Magician1","Expert_Magician2","Expert_Magician3","Expert_Fighter1","Expert_Fighter2","Expert_Fighter3","Expert_Archer1","Expert_Archer2","Expert_Archer3","Fatal1","Fatal2","Fatal3","Attack_Delay_1","Attack_Delay_2","Attack_Delay_3","Spell1","Spell2","Spell3"];
const a142: string[] = ["Strength3","Inteligence3","Dexterity3","Agility3","Vitality3","Luck3"];
const a143: string[] = ["HeroBoots_STR","HeroBoots_LUK","HeroBoots_DEX","HeroBoots_INT","HeroBoots_VIT","HeroBoots_AGI"];
const a144: string[] = ["Spell1","Spell2","Spell3","Spell4","Sharp1","Sharp2","Sharp3","Sharp4","Fatal1","Fatal2","Fatal3","Fatal4","Fighting_Spirit4","Fighting_Spirit5","Fighting_Spirit6","Fighting_Spirit7"];
const a145: string[] = ["Strength5","Inteligence5","Agility5","Vitality5","Luck5"];
const a146: string[] = ["HeroInsignia_STR","HeroInsignia_LUK","HeroInsignia_DEX","HeroInsignia_INT","HeroInsignia_VIT","HeroInsignia_AGI"];
const a147: string[] = ["Hero_Valor_AG_1","Hero_Valor_AG_2","Hero_Valor_AG_3","Hero_Valor_DK_1","Hero_Valor_DK_2","Hero_Valor_DK_3","Hero_Valor_SKE_1","Hero_Valor_SKE_2","Hero_Valor_SKE_3","Hero_Valor_MT_1","Hero_Valor_MT_2","Hero_Valor_MT_3","Hero_Valor_BO_1","Hero_Valor_BO_2","Hero_Valor_BO_3"];
const a148: string[] = ["Acute3","Tenacity3","MasterArcher3","Adamatine3","MagicEessence3","Mettle3"];
const a149: string[] = ["Barmund_Pow1","Barmund_Pow2","Barmund_Pow3","Barmund_Spl1","Barmund_Spl2","Barmund_Spl3","Barmund_Con1","Barmund_Con2","Barmund_Con3","Barmund_Crt1","Barmund_Crt2","Barmund_Crt3","Barmund_Sta1","Barmund_Sta2","Barmund_Sta3"];
const a150: string[] = ["Ba_Stead1","Ba_Stead2","Ba_Stead3","Ba_Stead4","Ba_Stead5","Ba_Tenacity1","Ba_Tenacity2","Ba_Tenacity3","Ba_Tenacity4","Ba_Tenacity5","Ba_Intelligence1","Ba_Intelligence2","Ba_Intelligence3","Ba_Intelligence4","Ba_Intelligence5","Ba_focus1","Ba_focus2","Ba_focus3","Ba_focus4","Ba_focus5","Ba_Agility1","Ba_Agility2","Ba_Agility3","Ba_Agility4","Ba_Agility5","Ba_Mental1","Ba_Mental2","Ba_Mental3","Ba_Mental4","Ba_Mental5"];
const a151: string[] = ["Ba_Pow1","Ba_Pow2","Ba_Pow3","Ba_Pow4","Ba_Pow5","Ba_Con1","Ba_Con2","Ba_Con3","Ba_Con4","Ba_Con5","Ba_Crt1","Ba_Crt2","Ba_Crt3","Ba_Crt4","Ba_Crt5","Ba_Sta1","Ba_Sta2","Ba_Sta3","Ba_Sta4","Ba_Sta5","Ba_Spl1","Ba_Spl2","Ba_Spl3","Ba_Spl4","Ba_Spl5","Ba_Wis1","Ba_Wis2","Ba_Wis3","Ba_Wis4","Ba_Wis5"];
const a152: string[] = ["Bio_Jam_Df1","Bio_Jam_Df2","Bio_Jam_Df3","Bio_Jam_Es1","Bio_Jam_Es2","Bio_Jam_Es3","Bio_Jam_Vl1","Bio_Jam_Vl2","Bio_Jam_Vl3","Bio_Jam_Eq1","Bio_Jam_Eq2","Bio_Jam_Eq3","Bio_Jam_Hd1","Bio_Jam_Hd2","Bio_Jam_Hd3","Bio_Jam_Normal","Bio_Jam_Boss"];
const a153: string[] = ["Barmund_Flame1","Barmund_Flame2","Barmund_Flame3","Barmund_Flame4","Barmund_Flame5","Barmund_Ice1","Barmund_Ice2","Barmund_Ice3","Barmund_Ice4","Barmund_Ice5","Barmund_Plain1","Barmund_Plain2","Barmund_Plain3","Barmund_Plain4","Barmund_Plain5","Barmund_Death1","Barmund_Death2","Barmund_Death3","Barmund_Death4","Barmund_Death5"];
const a154: string[] = ["Flame_Earth_R_1","Flame_Earth_R_2","Flame_Earth_R_3","Flame_Earth_R_4","Flame_Earth_R_5","Flame_Earth_R_6","Flame_Earth_R_7","Flame_Earth_R_8","Flame_Earth_R_9","Flame_Earth_R_10"];
const a155: string[] = ["Earth_R_1","Earth_R_2","Earth_R_3","Earth_R_4","Earth_R_5"];
const a156: string[] = ["Flame_R_1","Flame_R_2","Flame_R_3","Flame_R_4","Flame_R_5"];
const a157: string[] = ["Ice_Storm_R_1","Ice_Storm_R_2","Ice_Storm_R_3","Ice_Storm_R_4","Ice_Storm_R_5","Ice_Storm_R_6","Ice_Storm_R_7","Ice_Storm_R_8","Ice_Storm_R_9","Ice_Storm_R_10"];
const a158: string[] = ["Storm_R_1","Storm_R_2","Storm_R_3","Storm_R_4","Storm_R_5"];
const a159: string[] = ["Ice_R_1","Ice_R_2","Ice_R_3","Ice_R_4","Ice_R_5"];
const a160: string[] = ["Soul_Purify_R_1","Soul_Purify_R_2","Soul_Purify_R_3","Soul_Purify_R_4","Soul_Purify_R_5","Soul_Purify_R_6","Soul_Purify_R_7","Soul_Purify_R_8","Soul_Purify_R_9","Soul_Purify_R_10"];
const a161: string[] = ["Purify_R_1","Purify_R_2","Purify_R_3","Purify_R_4","Purify_R_5"];
const a162: string[] = ["Soul_R_1","Soul_R_2","Soul_R_3","Soul_R_4","Soul_R_5"];
const a163: string[] = ["Corrupt_Poison_R_1","Corrupt_Poison_R_2","Corrupt_Poison_R_3","Corrupt_Poison_R_4","Corrupt_Poison_R_5","Corrupt_Poison_R_6","Corrupt_Poison_R_7","Corrupt_Poison_R_8","Corrupt_Poison_R_9","Corrupt_Poison_R_10"];
const a164: string[] = ["Poison_R_1","Poison_R_2","Poison_R_3","Poison_R_4","Poison_R_5"];
const a165: string[] = ["Corrupt_R_1","Corrupt_R_2","Corrupt_R_3","Corrupt_R_4","Corrupt_R_5"];
const a166: string[] = ["Mad_Bunny_Enchant_1_1","Mad_Bunny_Enchant_1_2","Mad_Bunny_Enchant_1_3","Mad_Bunny_Enchant_2_1","Mad_Bunny_Enchant_2_2","Mad_Bunny_Enchant_2_3","Mad_Bunny_Enchant_3_1","Mad_Bunny_Enchant_3_2","Mad_Bunny_Enchant_3_3","Mad_Bunny_Enchant_3_6","Mad_Bunny_Enchant_3_5","Mad_Bunny_Enchant_3_4","Mad_Bunny_Enchant_5_1","Mad_Bunny_Enchant_5_2","Mad_Bunny_Enchant_5_3","Mad_Bunny_Enchant_6_1","Mad_Bunny_Enchant_6_2","Mad_Bunny_Enchant_6_3","Mad_Bunny_Enchant_7_1","Mad_Bunny_Enchant_7_2","Mad_Bunny_Enchant_7_3","Mad_Bunny_Enchant_8_1","Mad_Bunny_Enchant_8_2","Mad_Bunny_Enchant_8_3"];
const a167: string[] = ["Sharp1","Sharp2","Sharp3","Sharp4","Sharp5","Attack_Delay_1","Attack_Delay_2","Attack_Delay_3","Attack_Delay_4","Attack_Delay_5","Hit_Plus1","Hit_Plus2","Hit_Plus3","Hit_Plus4","Hit_Plus5","Caster1","Caster2","Caster3","Caster4","Caster5"];
const a168: string[] = ["Isgard_2_Warrior2","Isgard_2_Ranger2","Isgard_2_Assassin2","Isgard_2_Mage2"];
const a169: string[] = ["Isgard_3_Warrior","Isgard_3_Ranger","Isgard_3_Assassin","Isgard_3_Mage"];
const a170: string[] = ["Isgard_4"];
const a171: string[] = ["Ice_C_Orb_War2","Ice_C_Orb_Ran2","Ice_C_Orb_Mag2"];
const a172: string[] = ["Ice_C_Orb_War","Ice_C_Orb_Ran","Ice_C_Orb_Mag","Ice_C_Orb_Force"];
const a173: string[] = ["Ice_C_Orb_Pow_S","Ice_C_Orb_Spl_W","Ice_C_Orb_Con_C","Ice_C_Orb_S_Delay"];
const a174: string[] = ["Ice_C_Orb_P_Full"];
const a175: string[] = ["Ice_C_Orb_Speed","Ice_C_Orb_Caster","Ice_C_Orb_Guide"];
const a176: string[] = ["Ice_C_Orb_Def","Ice_C_Orb_Mdef"];
const a177: string[] = ["Ice_C_Orb_Ov_Pow","Ice_C_Orb_Fi_Con","Ice_C_Orb_Bu_Spl"];
const a178: string[] = ["Ice_C_Orb_P_F","Ice_C_Orb_M_F","Ice_C_Orb_Robust"];
const a179: string[] = ["Ice_C_Orb_Hp","Ice_C_Orb_Sp","Ice_C_Orb_F_Cast"];
const a180: string[] = ["Ice_C_Orb_P_P","Ice_C_Orb_M_P","Ice_C_Orb_A_Force"];
const a181: string[] = ["Ice_C_Orb_F_Spirit","Ice_C_Orb_E_Archer","Ice_C_Orb_Fatal","Ice_C_Orb_Spell"];
const a182: string[] = ["Ice_C_Orb_Str","Ice_C_Orb_Dex","Ice_C_Orb_Int","Ice_C_Orb_Spd"];
const a183: string[] = ["Ice_C_Orb_Agi","Ice_C_Orb_Vit","Ice_C_Orb_Luk","Ice_C_Orb_Spd"];
const a184: string[] = ["Ice_C_Orb_Guard","Ice_C_Orb_Intel"];
const a185: string[] = ["Ice_C_Orb_Res","Ice_C_Orb_Mres"];
const a186: string[] = ["Ice_C_Orb_D","Ice_C_Orb_A"];
const a187: string[] = ["Glacier_F_Orb_156","Glacier_F_Orb_157","Glacier_F_Orb_158","Glacier_F_Orb_159","Glacier_F_Orb_160","Glacier_F_Orb_161","Glacier_F_Orb_81","Glacier_F_Orb_82","Glacier_F_Orb_83","Glacier_F_Orb_84","Glacier_F_Orb_85","Glacier_F_Orb_86","Glacier_F_Orb_87","Glacier_F_Orb_88","Glacier_F_Orb_89","Glacier_F_Orb_90","Glacier_F_Orb_91","Glacier_F_Orb_92","Glacier_F_Orb_93","Glacier_F_Orb_94","Glacier_F_Orb_95","Glacier_F_Orb_96","Glacier_F_Orb_97","Glacier_F_Orb_98","Glacier_F_Orb_99","Glacier_F_Orb_100","Glacier_F_Orb_101","Glacier_F_Orb_102","Glacier_F_Orb_103","Glacier_F_Orb_104","Glacier_F_Orb_105","Glacier_F_Orb_106","Glacier_F_Orb_107","Glacier_F_Orb_108","Glacier_F_Orb_109","Glacier_F_Orb_110","Glacier_F_Orb_111","Glacier_F_Orb_112","Glacier_F_Orb_113","Glacier_F_Orb_114","Glacier_F_Orb_115","Glacier_F_Orb_116","Glacier_F_Orb_117","Glacier_F_Orb_118","Glacier_F_Orb_119","Glacier_F_Orb_120","Glacier_F_Orb_121","Glacier_F_Orb_122","Glacier_F_Orb_123","Glacier_F_Orb_124","Glacier_F_Orb_125","Glacier_F_Orb_126","Glacier_F_Orb_127","Glacier_F_Orb_128","Glacier_F_Orb_129","Glacier_F_Orb_130","Glacier_F_Orb_131","Glacier_F_Orb_132","Glacier_F_Orb_133","Glacier_F_Orb_134","Glacier_F_Orb_135","Glacier_F_Orb_136","Glacier_F_Orb_137","Glacier_F_Orb_138","Glacier_F_Orb_139","Glacier_F_Orb_140","Glacier_F_Orb_141","Glacier_F_Orb_142","Glacier_F_Orb_143","Glacier_F_Orb_144","Glacier_F_Orb_145","Glacier_F_Orb_146","Glacier_F_Orb_147","Glacier_F_Orb_148","Glacier_F_Orb_149","Glacier_F_Orb_162","Glacier_F_Orb_163","Glacier_F_Orb_164","Glacier_F_Orb_165","Glacier_F_Orb_166","Glacier_F_Orb_167","Glacier_F_Orb_168","Glacier_F_Orb_169","Glacier_F_Orb_170","Glacier_F_Orb_171","Glacier_F_Orb_172","Glacier_F_Orb_173","Glacier_F_Orb_174","Glacier_F_Orb_175","Glacier_F_Orb_176","Glacier_F_Orb_177","Glacier_F_Orb_178","Glacier_F_Orb_179","Glacier_F_Orb_180","Glacier_F_Orb_181","Glacier_F_Orb_182","Glacier_F_Orb_183","Glacier_F_Orb_184","Glacier_F_Orb_185","Glacier_F_Orb_186","Glacier_F_Orb_187","Glacier_F_Orb_188","Glacier_F_Orb_189","Glacier_F_Orb_190","Glacier_F_Orb_191","Glacier_F_Orb_192","Glacier_F_Orb_193","Glacier_F_Orb_194","Glacier_F_Orb_195","Glacier_F_Orb_196","Glacier_F_Orb_197","Glacier_F_Orb_198","Glacier_F_Orb_199","Glacier_F_Orb_200","Glacier_F_Orb_201","Glacier_F_Orb_202","Glacier_F_Orb_203","Glacier_F_Orb_204","Glacier_F_Orb_205","Glacier_F_Orb_206","Glacier_F_Orb_207","Glacier_F_Orb_208","Glacier_F_Orb_209","Glacier_F_Orb_210","Glacier_F_Orb_211","Glacier_F_Orb_212","Glacier_F_Orb_213","Glacier_F_Orb_214","Glacier_F_Orb_215","Glacier_F_Orb_216","Glacier_F_Orb_217","Glacier_F_Orb_218","Glacier_F_Orb_219","Glacier_F_Orb_220","Glacier_F_Orb_221","Glacier_F_Orb_222","Glacier_F_Orb_223","Glacier_F_Orb_224","Glacier_F_Orb_225","Glacier_F_Orb_226","Glacier_F_Orb_227","Glacier_F_Orb_228","Glacier_F_Orb_229"];
const a188: string[] = ["Glacier_F_Orb_156","Glacier_F_Orb_157","Glacier_F_Orb_158","Glacier_F_Orb_159","Glacier_F_Orb_160","Glacier_F_Orb_161","Glacier_F_Orb_1","Glacier_F_Orb_2","Glacier_F_Orb_3","Glacier_F_Orb_4","Glacier_F_Orb_5","Glacier_F_Orb_6","Glacier_F_Orb_7","Glacier_F_Orb_8","Glacier_F_Orb_9","Glacier_F_Orb_10","Glacier_F_Orb_11","Glacier_F_Orb_12","Glacier_F_Orb_13","Glacier_F_Orb_14","Glacier_F_Orb_15","Glacier_F_Orb_16","Glacier_F_Orb_17","Glacier_F_Orb_18","Glacier_F_Orb_19","Glacier_F_Orb_20","Glacier_F_Orb_21","Glacier_F_Orb_22","Glacier_F_Orb_23","Glacier_F_Orb_24","Glacier_F_Orb_25","Glacier_F_Orb_26","Glacier_F_Orb_27","Glacier_F_Orb_28","Glacier_F_Orb_29","Glacier_F_Orb_30","Glacier_F_Orb_31","Glacier_F_Orb_32","Glacier_F_Orb_33","Glacier_F_Orb_34","Glacier_F_Orb_35","Glacier_F_Orb_36","Glacier_F_Orb_37","Glacier_F_Orb_38","Glacier_F_Orb_39","Glacier_F_Orb_40","Glacier_F_Orb_41","Glacier_F_Orb_42","Glacier_F_Orb_43","Glacier_F_Orb_44","Glacier_F_Orb_45","Glacier_F_Orb_46","Glacier_F_Orb_47","Glacier_F_Orb_48","Glacier_F_Orb_49","Glacier_F_Orb_50","Glacier_F_Orb_51","Glacier_F_Orb_52","Glacier_F_Orb_53","Glacier_F_Orb_54","Glacier_F_Orb_55","Glacier_F_Orb_56","Glacier_F_Orb_57","Glacier_F_Orb_58","Glacier_F_Orb_59","Glacier_F_Orb_60","Glacier_F_Orb_61","Glacier_F_Orb_62","Glacier_F_Orb_63","Glacier_F_Orb_64","Glacier_F_Orb_65","Glacier_F_Orb_66","Glacier_F_Orb_67","Glacier_F_Orb_68","Glacier_F_Orb_69","Glacier_F_Orb_70","Glacier_F_Orb_71","Glacier_F_Orb_72","Glacier_F_Orb_73","Glacier_F_Orb_74","Glacier_F_Orb_75","Glacier_F_Orb_76","Glacier_F_Orb_77","Glacier_F_Orb_78","Glacier_F_Orb_79","Glacier_F_Orb_80"];
const a189: string[] = ["Glacier_F_Orb_153","Glacier_F_Orb_154","Glacier_F_Orb_155","Glacier_F_Orb_156","Glacier_F_Orb_157","Glacier_F_Orb_158","Glacier_F_Orb_159","Glacier_F_Orb_160","Glacier_F_Orb_161"];
const a190: string[] = ["Glacier_F_Orb_150","Glacier_F_Orb_151","Glacier_F_Orb_152"];
const a191: string[] = ["Snake_G_Blessing"];
const a192: string[] = ["Snake_A_Atk_4","Snake_A_Atk_5","Snake_A_Atk_6","Snake_A_Atk_7","Snake_A_Atk_8","Snake_A_Atk_9","Snake_A_Atk_10","Snake_A_Matk_4","Snake_A_Matk_5","Snake_A_Matk_6","Snake_A_Matk_7","Snake_A_Matk_8","Snake_A_Matk_9","Snake_A_Matk_10"];
const a193: string[] = ["Snake_A_Def_4","Snake_A_Def_5","Snake_A_Def_6","Snake_A_Def_7","Snake_A_Def_8","Snake_A_Def_9","Snake_A_Def_10"];
const a194: string[] = ["Snake_G_Grace"];
const a195: string[] = ["Snake_H_Atk_4","Snake_H_Atk_5","Snake_H_Atk_6","Snake_H_Atk_7","Snake_H_Atk_8","Snake_H_Atk_9","Snake_H_Atk_10","Snake_H_Matk_4","Snake_H_Matk_5","Snake_H_Matk_6","Snake_H_Matk_7","Snake_H_Matk_8","Snake_H_Matk_9","Snake_H_Matk_10"];
const a196: string[] = ["Snake_H_Def_4","Snake_H_Def_5","Snake_H_Def_6","Snake_H_Def_7","Snake_H_Def_8","Snake_H_Def_9","Snake_H_Def_10"];
const a197: string[] = ["Snake_G_Glory"];
const a198: string[] = ["Snake_S_Atk_4","Snake_S_Atk_5","Snake_S_Atk_6","Snake_S_Atk_7","Snake_S_Atk_8","Snake_S_Atk_9","Snake_S_Atk_10","Snake_S_Matk_4","Snake_S_Matk_5","Snake_S_Matk_6","Snake_S_Matk_7","Snake_S_Matk_8","Snake_S_Matk_9","Snake_S_Matk_10"];
const a199: string[] = ["Snake_S_Def_4","Snake_S_Def_5","Snake_S_Def_6","Snake_S_Def_7","Snake_S_Def_8","Snake_S_Def_9","Snake_S_Def_10"];
const a200: string[] = ["Physical_Grade_1","Physical_Grade_2","Physical_Grade_3","Physical_Grade_4","Physical_Grade_5","Magical_Grade_1","Magical_Grade_2","Magical_Grade_3","Magical_Grade_4","Magical_Grade_5"];
const a201: string[] = ["Glacier_F_Orb_81","Glacier_F_Orb_82","Glacier_F_Orb_83","Glacier_F_Orb_84","Glacier_F_Orb_85","Glacier_F_Orb_86","Glacier_F_Orb_87","Glacier_F_Orb_88","Glacier_F_Orb_89","Glacier_F_Orb_90","Glacier_F_Orb_91","Glacier_F_Orb_92","Glacier_F_Orb_93","Glacier_F_Orb_94","Glacier_F_Orb_95","Glacier_F_Orb_96","Glacier_F_Orb_97","Glacier_F_Orb_98","Glacier_F_Orb_99","Glacier_F_Orb_100","Glacier_F_Orb_101","Glacier_F_Orb_102","Glacier_F_Orb_103","Glacier_F_Orb_104","Glacier_F_Orb_105","Glacier_F_Orb_106","Glacier_F_Orb_107","Glacier_F_Orb_108","Glacier_F_Orb_109","Glacier_F_Orb_110","Glacier_F_Orb_111","Glacier_F_Orb_112","Glacier_F_Orb_113","Glacier_F_Orb_114","Glacier_F_Orb_115","Glacier_F_Orb_116","Glacier_F_Orb_117","Glacier_F_Orb_118","Glacier_F_Orb_119","Glacier_F_Orb_120","Glacier_F_Orb_121","Glacier_F_Orb_122","Glacier_F_Orb_123","Glacier_F_Orb_124","Glacier_F_Orb_125","Glacier_F_Orb_126","Glacier_F_Orb_127","Glacier_F_Orb_128","Glacier_F_Orb_129","Glacier_F_Orb_130","Glacier_F_Orb_131","Glacier_F_Orb_132","Glacier_F_Orb_133","Glacier_F_Orb_134","Glacier_F_Orb_135","Glacier_F_Orb_136","Glacier_F_Orb_137","Glacier_F_Orb_138","Glacier_F_Orb_139","Glacier_F_Orb_140","Glacier_F_Orb_141","Glacier_F_Orb_142","Glacier_F_Orb_143","Glacier_F_Orb_144","Glacier_F_Orb_145","Glacier_F_Orb_146","Glacier_F_Orb_147","Glacier_F_Orb_148","Glacier_F_Orb_149","Glacier_F_Orb_162","Glacier_F_Orb_163","Glacier_F_Orb_164","Glacier_F_Orb_165","Glacier_F_Orb_166","Glacier_F_Orb_167","Glacier_F_Orb_168","Glacier_F_Orb_169","Glacier_F_Orb_170","Glacier_F_Orb_171","Glacier_F_Orb_172","Glacier_F_Orb_173","Glacier_F_Orb_174","Glacier_F_Orb_175","Glacier_F_Orb_176","Glacier_F_Orb_177","Glacier_F_Orb_178","Glacier_F_Orb_179","Glacier_F_Orb_180","Glacier_F_Orb_181","Glacier_F_Orb_182","Glacier_F_Orb_183","Glacier_F_Orb_184","Glacier_F_Orb_185","Glacier_F_Orb_186","Glacier_F_Orb_187","Glacier_F_Orb_188","Glacier_F_Orb_189","Glacier_F_Orb_190","Glacier_F_Orb_191","Glacier_F_Orb_192","Glacier_F_Orb_193","Glacier_F_Orb_194","Glacier_F_Orb_195","Glacier_F_Orb_196","Glacier_F_Orb_197","Glacier_F_Orb_198","Glacier_F_Orb_199","Glacier_F_Orb_200","Glacier_F_Orb_201","Glacier_F_Orb_202","Glacier_F_Orb_203","Glacier_F_Orb_204","Glacier_F_Orb_205","Glacier_F_Orb_206","Glacier_F_Orb_207","Glacier_F_Orb_208","Glacier_F_Orb_209","Glacier_F_Orb_210","Glacier_F_Orb_211","Glacier_F_Orb_212","Glacier_F_Orb_213","Glacier_F_Orb_214","Glacier_F_Orb_215","Glacier_F_Orb_216","Glacier_F_Orb_217","Glacier_F_Orb_218","Glacier_F_Orb_219","Glacier_F_Orb_220","Glacier_F_Orb_221","Glacier_F_Orb_222","Glacier_F_Orb_223","Glacier_F_Orb_224","Glacier_F_Orb_225","Glacier_F_Orb_226","Glacier_F_Orb_227","Glacier_F_Orb_228","Glacier_F_Orb_229"];
const a202: string[] = ["Glacier_F_Orb_1","Glacier_F_Orb_2","Glacier_F_Orb_3","Glacier_F_Orb_4","Glacier_F_Orb_5","Glacier_F_Orb_6","Glacier_F_Orb_7","Glacier_F_Orb_8","Glacier_F_Orb_9","Glacier_F_Orb_10","Glacier_F_Orb_11","Glacier_F_Orb_12","Glacier_F_Orb_13","Glacier_F_Orb_14","Glacier_F_Orb_15","Glacier_F_Orb_16","Glacier_F_Orb_17","Glacier_F_Orb_18","Glacier_F_Orb_19","Glacier_F_Orb_20","Glacier_F_Orb_21","Glacier_F_Orb_22","Glacier_F_Orb_23","Glacier_F_Orb_24","Glacier_F_Orb_25","Glacier_F_Orb_26","Glacier_F_Orb_27","Glacier_F_Orb_28","Glacier_F_Orb_29","Glacier_F_Orb_30","Glacier_F_Orb_31","Glacier_F_Orb_32","Glacier_F_Orb_33","Glacier_F_Orb_34","Glacier_F_Orb_35","Glacier_F_Orb_36","Glacier_F_Orb_37","Glacier_F_Orb_38","Glacier_F_Orb_39","Glacier_F_Orb_40","Glacier_F_Orb_41","Glacier_F_Orb_42","Glacier_F_Orb_43","Glacier_F_Orb_44","Glacier_F_Orb_45","Glacier_F_Orb_46","Glacier_F_Orb_47","Glacier_F_Orb_48","Glacier_F_Orb_49","Glacier_F_Orb_50","Glacier_F_Orb_51","Glacier_F_Orb_52","Glacier_F_Orb_53","Glacier_F_Orb_54","Glacier_F_Orb_55","Glacier_F_Orb_56","Glacier_F_Orb_57","Glacier_F_Orb_58","Glacier_F_Orb_59","Glacier_F_Orb_60","Glacier_F_Orb_61","Glacier_F_Orb_62","Glacier_F_Orb_63","Glacier_F_Orb_64","Glacier_F_Orb_65","Glacier_F_Orb_66","Glacier_F_Orb_67","Glacier_F_Orb_68","Glacier_F_Orb_69","Glacier_F_Orb_70","Glacier_F_Orb_71","Glacier_F_Orb_72","Glacier_F_Orb_73","Glacier_F_Orb_74","Glacier_F_Orb_75","Glacier_F_Orb_76","Glacier_F_Orb_77","Glacier_F_Orb_78","Glacier_F_Orb_79","Glacier_F_Orb_80","Glacier_F_Orb_81","Glacier_F_Orb_82","Glacier_F_Orb_83","Glacier_F_Orb_84","Glacier_F_Orb_85","Glacier_F_Orb_86","Glacier_F_Orb_87","Glacier_F_Orb_88","Glacier_F_Orb_89","Glacier_F_Orb_90","Glacier_F_Orb_91","Glacier_F_Orb_92","Glacier_F_Orb_93","Glacier_F_Orb_94","Glacier_F_Orb_95","Glacier_F_Orb_96","Glacier_F_Orb_97","Glacier_F_Orb_98","Glacier_F_Orb_99","Glacier_F_Orb_100","Glacier_F_Orb_101","Glacier_F_Orb_102","Glacier_F_Orb_103","Glacier_F_Orb_104","Glacier_F_Orb_105","Glacier_F_Orb_106","Glacier_F_Orb_107","Glacier_F_Orb_108","Glacier_F_Orb_109","Glacier_F_Orb_110","Glacier_F_Orb_111","Glacier_F_Orb_112","Glacier_F_Orb_113","Glacier_F_Orb_114","Glacier_F_Orb_115","Glacier_F_Orb_116","Glacier_F_Orb_117","Glacier_F_Orb_118","Glacier_F_Orb_119","Glacier_F_Orb_120","Glacier_F_Orb_121","Glacier_F_Orb_122","Glacier_F_Orb_123","Glacier_F_Orb_124","Glacier_F_Orb_125","Glacier_F_Orb_126","Glacier_F_Orb_127","Glacier_F_Orb_128","Glacier_F_Orb_129","Glacier_F_Orb_130","Glacier_F_Orb_131","Glacier_F_Orb_132","Glacier_F_Orb_133","Glacier_F_Orb_134","Glacier_F_Orb_135","Glacier_F_Orb_136","Glacier_F_Orb_137","Glacier_F_Orb_138","Glacier_F_Orb_139","Glacier_F_Orb_140","Glacier_F_Orb_141","Glacier_F_Orb_142","Glacier_F_Orb_143","Glacier_F_Orb_144","Glacier_F_Orb_145","Glacier_F_Orb_146","Glacier_F_Orb_147","Glacier_F_Orb_148","Glacier_F_Orb_149","Glacier_F_Orb_162","Glacier_F_Orb_163","Glacier_F_Orb_164","Glacier_F_Orb_165","Glacier_F_Orb_166","Glacier_F_Orb_167","Glacier_F_Orb_168","Glacier_F_Orb_169","Glacier_F_Orb_170","Glacier_F_Orb_171","Glacier_F_Orb_172","Glacier_F_Orb_173","Glacier_F_Orb_174","Glacier_F_Orb_175","Glacier_F_Orb_176","Glacier_F_Orb_177","Glacier_F_Orb_178","Glacier_F_Orb_179","Glacier_F_Orb_180","Glacier_F_Orb_181","Glacier_F_Orb_182","Glacier_F_Orb_183","Glacier_F_Orb_184","Glacier_F_Orb_185","Glacier_F_Orb_186","Glacier_F_Orb_187","Glacier_F_Orb_188","Glacier_F_Orb_189","Glacier_F_Orb_190","Glacier_F_Orb_191","Glacier_F_Orb_192","Glacier_F_Orb_193","Glacier_F_Orb_194","Glacier_F_Orb_195","Glacier_F_Orb_196","Glacier_F_Orb_197","Glacier_F_Orb_198","Glacier_F_Orb_199","Glacier_F_Orb_200","Glacier_F_Orb_201","Glacier_F_Orb_202","Glacier_F_Orb_203","Glacier_F_Orb_204","Glacier_F_Orb_205","Glacier_F_Orb_206","Glacier_F_Orb_207","Glacier_F_Orb_208","Glacier_F_Orb_209","Glacier_F_Orb_210","Glacier_F_Orb_211","Glacier_F_Orb_212","Glacier_F_Orb_213","Glacier_F_Orb_214","Glacier_F_Orb_215","Glacier_F_Orb_216","Glacier_F_Orb_217","Glacier_F_Orb_218","Glacier_F_Orb_219","Glacier_F_Orb_220","Glacier_F_Orb_221","Glacier_F_Orb_222","Glacier_F_Orb_223","Glacier_F_Orb_224","Glacier_F_Orb_225","Glacier_F_Orb_226","Glacier_F_Orb_227","Glacier_F_Orb_228","Glacier_F_Orb_229"];
const a203: string[] = ["Expert_Archer3","Expert_Archer5","Expert_Fighter3","Expert_Fighter5","Expert_Magician3","Expert_Magician5","Spell3","Spell5","Attack_Delay_2","Attack_Delay_4","Skill_Delay1","Skill_Delay3"];
const a204: string[] = ["Acute2","Acute3","Acute4","Acute5","Tenacity2","Tenacity3","Tenacity4","Tenacity5","MasterArcher2","MasterArcher3","MasterArcher4","MasterArcher5","Adamatine2","Adamatine3","Adamatine4","Adamatine5","MagicEessence2","MagicEessence3","MagicEessence4","MagicEessence5","Mettle2","Mettle3","Mettle4","Mettle5"];
const a205: string[] = ["Ice_F_Orb_Skill_1","Ice_F_Orb_Skill_2","Ice_F_Orb_Skill_3","Ice_F_Orb_Skill_4","Ice_F_Orb_Skill_5","Ice_F_Orb_Skill_6","Ice_F_Orb_Skill_7","Ice_F_Orb_Skill_8","Ice_F_Orb_Skill_9","Ice_F_Orb_Skill_10","Ice_F_Orb_Skill_11","Ice_F_Orb_Skill_12","Ice_F_Orb_Skill_13","Ice_F_Orb_Skill_14","Ice_F_Orb_Skill_15","Ice_F_Orb_Skill_16","Ice_F_Orb_Skill_17","Ice_F_Orb_Skill_18","Ice_F_Orb_Skill_19","Ice_F_Orb_Skill_20","Ice_F_Orb_Skill_21","Ice_F_Orb_Skill_22","Ice_F_Orb_Skill_23","Ice_F_Orb_Skill_24","Ice_F_Orb_Skill_25","Ice_F_Orb_Skill_26","Ice_F_Orb_Skill_27","Ice_F_Orb_Skill_28","Ice_F_Orb_Skill_29","Ice_F_Orb_Skill_30","Ice_F_Orb_Skill_31","Ice_F_Orb_Skill_32","Ice_F_Orb_Skill_33","Ice_F_Orb_Skill_34","Ice_F_Orb_Skill_35","Ice_F_Orb_Skill_36","Ice_F_Orb_Skill_37","Ice_F_Orb_Skill_38","Ice_F_Orb_Skill_39","Ice_F_Orb_Skill_40","Ice_F_Orb_Skill_41","Ice_F_Orb_Skill_42","Ice_F_Orb_Skill_43","Ice_F_Orb_Skill_44","Ice_F_Orb_Skill_45","Ice_F_Orb_Skill_46","Ice_F_Orb_Skill_47","Ice_F_Orb_Skill_48","Ice_F_Orb_Skill_49","Ice_F_Orb_Skill_50","Ice_F_Orb_Skill_51","Ice_F_Orb_Skill_52","Ice_F_Orb_Skill_53","Ice_F_Orb_Skill_54","Ice_F_Orb_Skill_55","Ice_F_Orb_Skill_56","Ice_F_Orb_Skill_57"];
const a206: string[] = ["Ice_F_Orb_Ran","Ice_F_Orb_War","Ice_F_Orb_Mag","Ice_F_Orb_Force","Ice_F_Orb_S_Delay"];
const a207: string[] = ["Ice_F_Orb_Def","Ice_F_Orb_Mdef"];
const a208: string[] = ["Ice_F_Orb_Un_Vit","Ice_F_Orb_Sp_Int","Ice_F_Orb_Fi_Dex","Ice_F_Orb_Ov_Str","Ice_F_Orb_Fa_Agi","Ice_F_Orb_Lu_Luk"];
const a209: string[] = ["Ice_F_Orb_F_Cast","Ice_F_Orb_M_F","Ice_F_Orb_P_F"];
const a210: string[] = ["Ice_F_Orb_Def","Ice_F_Orb_Mdef","Ice_F_Orb_Hp","Ice_F_Orb_Sp","Ice_F_Orb_Robust"];
const a211: string[] = ["Ice_F_Orb_P_Full"];
const a212: string[] = ["Ice_F_Orb_Speed","Ice_F_Orb_Caster","Ice_F_Orb_Critical","Ice_F_Orb_Guide"];
const a213: string[] = ["Ice_F_Orb_Str","Ice_F_Orb_Dex","Ice_F_Orb_Agi","Ice_F_Orb_Int","Ice_F_Orb_Vit","Ice_F_Orb_luk","Ice_F_Orb_Def","Ice_F_Orb_Mdef"];
const a214: string[] = ["Ice_F_Orb_A_Delay","Ice_F_Orb_E_Archer","Ice_F_Orb_Fatal","Ice_F_Orb_F_Spirit","Ice_F_Orb_Spell"];
const a215: string[] = ["Ice_F_Orb_A_Force"];
const a216: string[] = ["Ice_F_Orb_Str","Ice_F_Orb_Dex","Ice_F_Orb_Int"];
const a217: string[] = ["Ice_F_Orb_Agi","Ice_F_Orb_Vit","Ice_F_Orb_luk"];
const a218: string[] = ["Gear_DN1","Gear_DN2","Gear_MT1","Gear_MT2","Gear_BO1","Gear_BO2","Gear_SHC1","Gear_SHC2","Gear_AG1","Gear_AG2","Gear_ABC1","Gear_ABC2","Gear_EM1","Gear_EM2","Gear_WH1","Gear_WH2","Gear_IQ1","Gear_IQ2","Gear_IG1","Gear_IG2","Gear_CD1","Gear_CD2","Gear_SKE1","Gear_SKE2","Gear_SOA1","Gear_SOA2","Gear_NW1","Gear_NW2","Gear_NW3","Gear_NW4","Gear_NW5","Gear_HN1","Gear_HN2","Gear_SS1","Gear_SS2","Gear_SS3","Gear_TR1","Gear_TR2","Gear_SH1","Gear_SH2","Gear_AT1","Gear_AT2"];
const a219: string[] = ["Gear_ATK","Gear_MATK","Gear_ASPD","Gear_CAST","Gear_SKILL","Gear_POW","Gear_SPL","Gear_STA","Gear_WIS","Gear_CRT","Gear_CON","Gear_PATK","Gear_SMATK"];
const a220: string[] = ["ClockAcc_GC1","ClockAcc_SN1","ClockAcc_SC1","ClockAcc_DR1","ClockAcc_WM1","ClockAcc_SN2","ClockAcc_WL1","ClockAcc_SOR1"];
const a221: string[] = ["Expert_Archer3","Expert_Archer5","Expert_Fighter3","Expert_Fighter5","Expert_Magician3","Expert_Magician5","Spell3","Spell5","Attack_Delay_2","Attack_Delay_4"];
const a222: string[] = ["Justice_Power","Injustice_Power"];
const a223: string[] = ["Acute1","Acute2","Acute3","Tenacity1","Tenacity2","Tenacity3","MasterArcher1","MasterArcher2","MasterArcher3","Adamatine1","Adamatine2","Adamatine3","MagicEessence1","MagicEessence2","MagicEessence3"];
const a224: string[] = ["Sharp1","Sharp2","Sharp3","Sharp4","Sharp5","Attack_Delay_1","Attack_Delay_2","Attack_Delay_3","Attack_Delay_4","Attack_Delay_5","Caster1","Caster2","Caster3","Caster4","Caster5","Hit_Plus1","Hit_Plus2","Hit_Plus3","Hit_Plus4","Hit_Plus5"];
const a225: string[] = ["Justice_Vigor_CD","Injustice_Vigor_CD"];
const a226: string[] = ["Expert_Fighter3","Expert_Fighter4","Expert_Fighter5","Expert_Magician3","Expert_Magician4","Expert_Magician5","Expert_Archer3","Expert_Archer4","Expert_Archer5","Attack_Delay_2","Attack_Delay_3","Attack_Delay_4","Spell5","Spell6","Spell7"];
const a227: string[] = ["Justice_Vigor_IQ","Injustice_Vigor_IQ"];
const a228: string[] = ["Justice_Vigor_SOA","Injustice_Vigor_SOA"];
const a229: string[] = ["Justice_Vigor_BO","Injustice_Vigor_BO"];
const a230: string[] = ["Justice_Vigor_DK","Injustice_Vigor_DK"];
const a231: string[] = ["Justice_Vigor_SH","Injustice_Vigor_SH"];
const a232: string[] = ["Justice_Vigor_EM","Injustice_Vigor_EM"];
const a233: string[] = ["Justice_Vigor_WH","Injustice_Vigor_WH"];
const a234: string[] = ["Justice_Vigor_SKE","Injustice_Vigor_SKE"];
const a235: string[] = ["Justice_Vigor_MT","Injustice_Vigor_MT"];
const a236: string[] = ["Justice_Vigor_SHC","Injustice_Vigor_SHC"];
const a237: string[] = ["Justice_Vigor_SS","Injustice_Vigor_SS"];
const a238: string[] = ["Justice_Vigor_ABC","Injustice_Vigor_ABC"];
const a239: string[] = ["Justice_Vigor_TR","Injustice_Vigor_TR"];
const a240: string[] = ["Justice_Vigor_HN","Injustice_Vigor_HN"];
const a241: string[] = ["Justice_Vigor_IG","Injustice_Vigor_IG"];
const a242: string[] = ["Justice_Vigor_AG","Injustice_Vigor_AG"];
const a243: string[] = ["Justice_Vigor_NW","Injustice_Vigor_NW"];
const a244: string[] = ["Acute1","Acute2","Acute3","Tenacity1","Tenacity2","Tenacity3","MasterArcher1","MasterArcher2","MasterArcher3","MagicEessence1","MagicEessence2","MagicEessence3","Mettle1","Mettle2","Mettle3"];
const a245: string[] = ["Expert_Fighter3","Expert_Fighter4","Expert_Fighter5","Expert_Magician3","Expert_Magician4","Expert_Magician5","Expert_Archer3","Expert_Archer4","Expert_Archer5"];
const a246: string[] = ["F_Crystal_CRI","F_Crystal_MATK","F_Crystal_MSP","F_Crystal_ATK","F_Crystal_MHP"];
const a247: string[] = ["M_Crystal_S_Cast","M_Crystal_S_Delay","M_Crystal_HitTarget","M_Crystal_CRI","M_Crystal_Atk_Speed"];
const a248: string[] = ["Warped_Spell1","Warped_Spell2","Warped_Spell3"];
const a249: string[] = ["Bishop_Blessing1","Bishop_Blessing2","Bishop_Blessing3","Bishop_Blessing4","Bishop_Blessing5"];
const a250: string[] = ["Expert_Fighter1","Expert_Fighter2","Expert_Fighter3","Expert_Fighter4","Expert_Fighter5","Expert_Archer1","Expert_Archer2","Expert_Archer3","Expert_Archer4","Expert_Archer5","Expert_Magician1","Expert_Magician2","Expert_Magician3","Expert_Magician4","Expert_Magician5"];
const a251: string[] = ["Acute_Jewel_3","Acute_Jewel_4","Acute_Jewel_5","Acute_Jewel_6","Acute_Jewel_7","Acute_Jewel_8","Acute_Jewel_9","Acute_Jewel_10","Tenacity_Jewel_3","Tenacity_Jewel_4","Tenacity_Jewel_5","Tenacity_Jewel_6","Tenacity_Jewel_7","Tenacity_Jewel_8","Tenacity_Jewel_9","Tenacity_Jewel_10","Master_A_Jewel_3","Master_A_Jewel_4","Master_A_Jewel_5","Master_A_Jewel_6","Master_A_Jewel_7","Master_A_Jewel_8","Master_A_Jewel_9","Master_A_Jewel_10","Mettle_Jewel_3","Mettle_Jewel_4","Mettle_Jewel_5","Mettle_Jewel_6","Mettle_Jewel_7","Mettle_Jewel_8","Mettle_Jewel_9","Mettle_Jewel_10","Magic_E_Jewel_3","Magic_E_Jewel_4","Magic_E_Jewel_5","Magic_E_Jewel_6","Magic_E_Jewel_7","Magic_E_Jewel_8","Magic_E_Jewel_9","Magic_E_Jewel_10","Spell_Jewel_3","Spell_Jewel_4","Spell_Jewel_5","Spell_Jewel_6","Spell_Jewel_7","Spell_Jewel_8","Spell_Jewel_9","Spell_Jewel_10","Adamatine_Jewel_3","Adamatine_Jewel_4","Adamatine_Jewel_5","Adamatine_Jewel_6","Adamatine_Jewel_7","Adamatine_Jewel_8","Adamatine_Jewel_9","Adamatine_Jewel_10","Fierce_A_Jewel_3","Fierce_A_Jewel_4","Fierce_A_Jewel_5","Fierce_A_Jewel_6","Fierce_A_Jewel_7","Fierce_A_Jewel_8","Fierce_A_Jewel_9","Fierce_A_Jewel_10","Great_C_Jewel_3","Great_C_Jewel_4","Great_C_Jewel_5","Great_C_Jewel_6","Great_C_Jewel_7","Great_C_Jewel_8","Great_C_Jewel_8","Great_C_Jewel_9","Great_C_Jewel_10"];
const a252: string[] = ["T_D_Jewel_STR_1","T_D_Jewel_STR_2","T_D_Jewel_STR_3","T_D_Jewel_AGI_1","T_D_Jewel_AGI_2","T_D_Jewel_AGI_3","T_D_Jewel_DEX_1","T_D_Jewel_DEX_2","T_D_Jewel_DEX_3","T_D_Jewel_VIT_1","T_D_Jewel_VIT_2","T_D_Jewel_VIT_3","T_D_Jewel_INT_1","T_D_Jewel_INT_2","T_D_Jewel_INT_3","T_D_Jewel_LUK_1","T_D_Jewel_LUK_2","T_D_Jewel_LUK_3","T_D_Jewel_SPR_1","T_D_Jewel_SPR_2","T_D_Jewel_SPR_3","T_D_Jewel_WIS_1","T_D_Jewel_WIS_2","T_D_Jewel_WIS_3","T_D_Jewel_POW_1","T_D_Jewel_POW_2","T_D_Jewel_POW_3","T_D_Jewel_CON_1","T_D_Jewel_CON_2","T_D_Jewel_CON_3"];
const a253: string[] = ["Strength1","Strength2","Strength3","Strength4","Strength5","Inteligence1","Inteligence2","Inteligence3","Inteligence4","Inteligence5","Vitality1","Vitality2","Vitality3","Vitality4","Vitality5","Luck1","Luck2","Luck3","Luck4","Luck5"];
const a254: string[] = ["Barmund_Flame3","Barmund_Ice3","Barmund_Plain3","Barmund_Death3","Barmund_Poison3"];
const a255: string[] = ["Bio_Jam_Df2","Bio_Jam_Es2","Bio_Jam_Vl2","Bio_Jam_Eq2","Bio_Jam_Hd2"];
const a256: string[] = ["Warrior_Orb_6","Warrior_Orb_7","Warrior_Orb_8","Warrior_Orb_9","Warrior_Orb_10","Warrior_Orb_11","Warrior_Orb_12","Warrior_Orb_13","Warrior_Orb_14","Warrior_Orb_15","Shooter_Orb_6","Shooter_Orb_7","Shooter_Orb_8","Shooter_Orb_9","Shooter_Orb_10","Shooter_Orb_11","Shooter_Orb_12","Shooter_Orb_13","Shooter_Orb_14","Shooter_Orb_15","Magician_Orb_6","Magician_Orb_7","Magician_Orb_8","Magician_Orb_9","Magician_Orb_10","Magician_Orb_11","Magician_Orb_12","Magician_Orb_13","Magician_Orb_14","Magician_Orb_15"];
const a257: string[] = ["Pow_Orb_6","Pow_Orb_7","Pow_Orb_8","Pow_Orb_9","Pow_Orb_10","Pow_Orb_11","Pow_Orb_12","Pow_Orb_13","Pow_Orb_14","Pow_Orb_15","Pow_Orb_16","Pow_Orb_17","Pow_Orb_18","Pow_Orb_19","Pow_Orb_20","Spl_Orb_6","Spl_Orb_7","Spl_Orb_8","Spl_Orb_9","Spl_Orb_10","Spl_Orb_11","Spl_Orb_12","Spl_Orb_13","Spl_Orb_14","Spl_Orb_15","Spl_Orb_16","Spl_Orb_17","Spl_Orb_18","Spl_Orb_19","Spl_Orb_20"];
const a258: string[] = ["Acute1","Acute2","Acute3","MasterArcher1","MasterArcher2","MasterArcher3","Tenacity1","Tenacity2","Tenacity3","MagicEessence1","MagicEessence2","MagicEessence3","Mettle1","Mettle2","Mettle3","Spell1","Spell2","Spell3"];
const a259: string[] = ["Pow_Enforce","SPL_Enforce","STA_Assist","STA_Enforce","WIS_Assist","CON_Assist","CON_Enforce_Melee","CON_Enforce_Magic","CRT_Enforce"];
const a260: string[] = ["FuriousEnergy_Not","FuriousEnergy_Und","FuriousEnergy_Ani","FuriousEnergy_Pla","FuriousEnergy_Ins","FuriousEnergy_Fis","FuriousEnergy_Dem","FuriousEnergy_Hum","FuriousEnergy_Ang","FuriousEnergy_Dra"];
const a261: string[] = ["FuriousMaterial_Not","FuriousMaterial_Wat","FuriousMaterial_Gro","FuriousMaterial_Fir","FuriousMaterial_Win","FuriousMaterial_Poi","FuriousMaterial_Sai","FuriousMaterial_Dar","FuriousMaterial_Tel","FuriousMaterial_Und"];
const a262: string[] = ["Ep21_2_P_Force","Ep21_2_M_Force","Ep21_2_G_Cooldown"];
const a263: string[] = ["Ep21_3_Berserker","Ep21_3_Marksman","Ep21_3_Executioner","Ep21_3_Wizard"];
const a264: string[] = ["Ep21_4_Def","Ep21_4_Mdef","Ep21_4_Warrior","Ep21_4_Archer","Ep21_4_Assassin","Ep21_4_Magician"];
const a265: string[] = ["Ep21_2_Melee","Ep21_2_Range","Ep21_2_Critical","Ep21_2_Spell","Ep21_2_Ab_All"];
const a266: string[] = ["Ep21_3_Speed","Ep21_3_Caster"];
const a267: string[] = ["Ep21_4_Def","Ep21_4_Mdef"];
const a268: string[] = ["Ep21_2_Ov_Power","Ep21_2_Fi_Shot","Ep21_2_Luk_Strike","Ep21_2_Spl_Buster"];
const a269: string[] = ["Ep21_3_Size_Atk","Ep21_3_Size_Matk"];
const a270: string[] = ["Ep21_4_Hp","Ep21_4_Sp","Ep21_4_Phy_Force","Ep21_4_Mag_Force"];
const a271: string[] = ["Ep21_2_Phy_Power","Ep21_2_Mag_Power"];
const a272: string[] = ["Ep21_3_Tenacity","Ep21_3_M_Archer","Ep21_3_Acute","Ep21_3_M_Eessence"];
const a273: string[] = ["Ep21_4_F_Spirit","Ep21_4_E_Archer","Ep21_4_Fatal","Ep21_4_Sp_Power"];
const a274: string[] = ["Expert_Fighter3","Expert_Fighter4","Expert_Fighter5","Expert_Archer3","Expert_Archer4","Expert_Archer5","Expert_Magician3","Expert_Magician4","Expert_Magician5","Spell3","Spell4","Spell5","Fatal2","Fatal3","Fatal4","Skill_Delay1","Skill_Delay2","Skill_Delay3","Neev_STR_1","Neev_AGI_1","Neev_INT_1","Neev_VIT_1","Neev_DEX_1","Neev_LUK_1"];
const a275: string[] = ["Spirit_Of_Star_04_CN","Spirit_Of_Star_05_CN","Spirit_Of_Star_06_CN","Spirit_Of_Star_07_CN","Expert_Archer3","Expert_Archer4","Expert_Archer5","Fighting_Spirit3","Fighting_Spirit4","Fighting_Spirit5","Spell2","Spell3","Spell4","Spell5","Fatal1","Fatal2","Fatal3","Fatal4"];
const a276: string[] = ["Expert_Fighter3","Expert_Fighter4","Expert_Fighter5","Expert_Archer3","Expert_Archer4","Expert_Archer5","Expert_Magician3","Expert_Magician4","Expert_Magician5","Fighting_Spirit3","Fighting_Spirit4","Fighting_Spirit5","Spell2","Spell3","Spell4","Spell5","Fatal1","Fatal2","Fatal3","Fatal4"];
const a277: string[] = ["Expert_Fighter3","Expert_Fighter4","Expert_Fighter5","Expert_Archer3","Expert_Archer4","Expert_Archer5","Expert_Magician3","Expert_Magician4","Expert_Magician5","Neev_STR_1","Neev_AGI_1","Neev_INT_1","Neev_VIT_1","Neev_DEX_1","Neev_LUK_1","Fighting_Spirit3","Fighting_Spirit4","Fighting_Spirit5","Spell2","Spell3","Spell4","Spell5","Fatal1","Fatal2","Fatal3","Fatal4"];
const a278: string[] = ["Gem_Str_TH_1","Gem_Str_TH_2","Gem_Int_TH_1","Gem_Int_TH_2","Gem_Dex_TH_1","Gem_Dex_TH_2","Gem_Agi_TH_1","Gem_Agi_TH_2","Gem_Luk_TH_1","Gem_Luk_TH_2","Gem_Vit_TH_1","Gem_Vit_TH_2"];
const a279: string[] = ["HeroAcc_AG1"];
const a280: string[] = ["HeroAcc_WL1"];
const a281: string[] = ["Spell3","Spell5","Expert_Archer3","Expert_Archer5","Attack_Delay_2","Attack_Delay_4","Expert_Fighter3","Expert_Fighter5","Expert_Magician3","Expert_Magician5"];
const a282: string[] = ["HeroAcc_DK1"];
const a283: string[] = ["HeroAcc_RK1"];
const a284: string[] = ["HeroAcc_SKE1"];
const a285: string[] = ["HeroAcc_SJ1"];
const a286: string[] = ["HeroAcc_MT1"];
const a287: string[] = ["HeroAcc_MC1"];
const a288: string[] = ["HeroAcc_BO1"];
const a289: string[] = ["HeroAcc_GN1"];
const a290: string[] = ["Ep21_4_Warrior","Ep21_4_Archer","Ep21_4_Assassin","Ep21_4_Magician"];
const a291: string[] = ["Ep21_2_Melee","Ep21_2_Range","Ep21_2_Critical","Ep21_2_Spell"];
const a292: string[] = ["Arbiter_Warrant","Bailiff_Warrant"];
const a293: string[] = ["Yorscalp_Str1","Yorscalp_Str2","Yorscalp_Str3","Yorscalp_Str4","Yorscalp_Int1","Yorscalp_Int2","Yorscalp_Int3","Yorscalp_Int4","Yorscalp_Smart1","Yorscalp_Smart2","Yorscalp_Smart3","Yorscalp_Smart4","Yorscalp_Speed1","Yorscalp_Speed2","Yorscalp_Speed3","Yorscalp_Speed4"];
const a294: string[] = ["Strength3","Strength4","Strength5","Inteligence3","Inteligence4","Inteligence5","Vitality3","Vitality4","Vitality5","Luck3","Luck4","Luck5"];
const a295: string[] = ["Ch01_3_S_Delay","Ch01_3_Force","Ch01_3_M_Force"];
const a296: string[] = ["Ch01_2_War2","Ch01_2_Ran2","Ch01_2_Sage2","Ch01_2_Mag2","Ch01_2_Assassin2","Ch01_2_Fighter2"];
const a297: string[] = ["Ch01_1_War","Ch01_1_Ran","Ch01_1_Sage","Ch01_1_Mag","Ch01_1_Assassin","Ch01_1_Fighter"];
const a298: string[] = ["Ch01_3_Over_Power","Ch01_3_Fire_Shot","Ch01_3_Spl_Buster","Ch01_3_Mag_Storm","Ch01_3_Lukcy_Strike","Ch01_3_Special_Agent"];
const a299: string[] = ["Ch01_2_P_F","Ch01_2_M_F"];
const a300: string[] = ["Ch01_1_Size_Atk","Ch01_1_Size_Matk"];
const a301: string[] = ["Ch01_3_Melee","Ch01_3_Range","Ch01_3_Spell","Ch01_3_Magic_P","Ch01_3_Critical","Ch01_3_Hit_Attack"];
const a302: string[] = ["Ch01_2_Speed","Ch01_2_Caster"];
const a303: string[] = ["Ch01_1_Def","Ch01_1_Mdef"];
const a304: string[] = ["Ch01_S_E_Fighting01","Ch01_S_E_Fighting02","Ch01_S_E_Fighting03","Ch01_S_E_Fighting04","Ch01_S_E_Fighting05","Ch01_S_E_Fighting06","Ch01_S_E_Prudence01","Ch01_S_E_Prudence02","Ch01_S_E_Prudence03","Ch01_S_E_Prudence04","Ch01_S_E_Prudence05","Ch01_S_E_Prudence06","Ch01_S_E_Pride01","Ch01_S_E_Pride02","Ch01_S_E_Pride03","Ch01_S_E_Pride04","Ch01_S_E_Pride05","Ch01_S_E_Pride06","Ch01_S_E_Sageness01","Ch01_S_E_Sageness02","Ch01_S_E_Sageness03","Ch01_S_E_Sageness04","Ch01_S_E_Sageness05","Ch01_S_E_Sageness06","Ch01_S_E_Volition01","Ch01_S_E_Volition02","Ch01_S_E_Volition03","Ch01_S_E_Volition04","Ch01_S_E_Volition05","Ch01_S_E_Volition06","Ch01_S_E_Will01","Ch01_S_E_Will02","Ch01_S_E_Will03","Ch01_S_E_Will04","Ch01_S_E_Will05","Ch01_S_E_Will06"];
const a305: string[] = ["Ch01_S_E_Flame01","Ch01_S_E_Flame01","Ch01_S_E_Flame03","Ch01_S_E_Flame04","Ch01_S_E_Flame05","Ch01_S_E_Flame06","Ch01_S_E_Frozen01","Ch01_S_E_Frozen02","Ch01_S_E_Frozen03","Ch01_S_E_Frozen04","Ch01_S_E_Frozen05","Ch01_S_E_Frozen06","Ch01_S_E_Earth01","Ch01_S_E_Earth02","Ch01_S_E_Earth03","Ch01_S_E_Earth04","Ch01_S_E_Earth05","Ch01_S_E_Earth06","Ch01_S_E_Death01","Ch01_S_E_Death02","Ch01_S_E_Death03","Ch01_S_E_Death04","Ch01_S_E_Death05","Ch01_S_E_Death06","Ch01_S_E_Poison01","Ch01_S_E_Poison02","Ch01_S_E_Poison03","Ch01_S_E_Poison04","Ch01_S_E_Poison05","Ch01_S_E_Poison06"];
const a306: string[] = ["Ch01_S_E_Life01","Ch01_S_E_Life02","Ch01_S_E_Life03","Ch01_S_E_Life04","Ch01_S_E_Life05","Ch01_S_E_Life06","Ch01_S_E_Regiment01","Ch01_S_E_Regiment02","Ch01_S_E_Regiment03","Ch01_S_E_Regiment04","Ch01_S_E_Regiment05","Ch01_S_E_Regiment06","Ch01_S_E_GAE01","Ch01_S_E_GAE02","Ch01_S_E_GAE03","Ch01_S_E_GAE04","Ch01_S_E_GAE05","Ch01_S_E_GAE06","Ch01_S_E_Immo01","Ch01_S_E_Immo02","Ch01_S_E_Immo03","Ch01_S_E_Immo04","Ch01_S_E_Immo05","Ch01_S_E_Immo06","Ch01_S_E_Vain01","Ch01_S_E_Vain02","Ch01_S_E_Vain03","Ch01_S_E_Vain04","Ch01_S_E_Vain05","Ch01_S_E_Vain06"];
const a307: string[] = ["Hunt_Ev_Warrior","Hunt_Ev_Archer","Hunt_Ev_Assassin","Hunt_Ev_Magician"];
const a308: string[] = ["Hunt_Ev_Atk","Hunt_Ev_Matk"];
const a309: string[] = ["Hunt_Ev_State"];
const a310: string[] = ["Hunt_Ev_Melee","Hunt_Ev_Range","Hunt_Ev_Critical","Hunt_Ev_Spell"];
const a311: string[] = ["Hunt_Ev_Speed","Hunt_Ev_Caster"];
const a312: string[] = ["Hunt_Ev_P_Force","Hunt_Ev_M_Force","Hunt_Ev_Robust","Hunt_Ev_F_Cast"];
const a313: string[] = ["Hunt_Ev_Hp","Hunt_Ev_Sp"];
const a314: string[] = ["Spirit_Of_Star_03_CN","Spirit_Of_Star_04_CN","Spirit_Of_Star_05_CN","Spirit_Of_Star_06_CN","Spirit_Of_Star_07_CN"];
const a315: string[] = ["5th_Enc_A_1","5th_Enc_A_2","5th_Enc_A_3","5th_Enc_B_1","5th_Enc_B_2","5th_Enc_B_3","5th_Enc_C_1","5th_Enc_C_2","5th_Enc_C_3","5th_Enc_D_1","5th_Enc_D_2","5th_Enc_D_3","5th_Enc_E_1","5th_Enc_E_2","5th_Enc_E_3","5th_Enc_F_1","5th_Enc_F_2","5th_Enc_F_3"];
const a316: string[] = ["M_Pow3","M_Sta3","M_Wis3","M_Spl3","M_Con3","M_Crt3"];
const a317: string[] = ["Strength5","Inteligence5","Vitality5","Agility5","Dexterity5","Luck5"];
const a318: string[] = ["Nimble_Soul","Casting_Soul","Critical_Soul","Expert_Soul","Robust_Soul","DK_Soul_SW","DK_Soul_SS","DK_Soul_HS","DK_Soul_MC","DK_Soul_DB","DK_Soul_DP","DK_Soul_SC"];
const a319: string[] = ["Nimble_Soul","Casting_Soul","Critical_Soul","Expert_Soul","Robust_Soul","IG_Soul_OS","IG_Soul_SS","IG_Soul_CR","IG_Soul_IC","IG_Soul_RS","IG_Soul_IP","IG_Soul_SM"];
const a320: string[] = ["Nimble_Soul","Casting_Soul","Critical_Soul","Expert_Soul","Robust_Soul","SHC_Soul_ES","SHC_Soul_SI","SHC_Soul_IC","SHC_Soul_SS","SHC_Soul_CS"];
const a321: string[] = ["Nimble_Soul","Casting_Soul","Critical_Soul","Expert_Soul","Robust_Soul","ABC_Soul_DS","ABC_Soul_CR","ABC_Soul_FS","ABC_Soul_AD","ABC_Soul_AS","ABC_Soul_FA","ABC_Soul_HAS","ABC_Soul_CB","ABC_Soul_CS","ABC_Soul_AF","ABC_Soul_PD"];
const a322: string[] = ["Nimble_Soul","Casting_Soul","Critical_Soul","Expert_Soul","Robust_Soul","CD_Soul_AB","CD_Soul_FL","CD_Soul_PT","CD_Soul_DF","CD_Soul_PN","CD_Soul_LE"];
const a323: string[] = ["Nimble_Soul","Casting_Soul","Critical_Soul","Expert_Soul","Robust_Soul","IQ_Soul_FT","IQ_Soul_JD","IQ_Soul_EX","IQ_Soul_FL","IQ_Soul_BFB","IQ_Soul_BH"];
const a324: string[] = ["Nimble_Soul","Casting_Soul","Critical_Soul","Expert_Soul","Robust_Soul","MT_Soul_AS","MT_Soul_SB","MT_Soul_MS","MT_Soul_TL","MT_Soul_RS","MT_Soul_PS","MT_Soul_EC","MT_Soul_OP"];
const a325: string[] = ["Nimble_Soul","Casting_Soul","Critical_Soul","Expert_Soul","Robust_Soul","BO_Soul_MT","BO_Soul_AZ","BO_Soul_EP","BO_Soul_MP","BO_Soul_DE","BO_Soul_RV"];
const a326: string[] = ["Nimble_Soul","Casting_Soul","Critical_Soul","Expert_Soul","Robust_Soul","WH_Soul_GS","WH_Soul_CB","WH_Soul_HS","WH_Soul_ST","WH_Soul_BT","WH_Soul_FT","WH_Soul_SW","WH_Soul_FB","WH_Soul_SA","WH_Soul_BA","WH_Soul_FA","WH_Soul_WA"];
const a327: string[] = ["Nimble_Soul","Casting_Soul","Critical_Soul","Expert_Soul","Robust_Soul","TR_Soul_RB","TR_Soul_RS","TR_Soul_MF","TR_Soul_RW","TR_Soul_FF"];
const a328: string[] = ["Nimble_Soul","Casting_Soul","Critical_Soul","Expert_Soul","Robust_Soul","AG_Soul_SV","AG_Soul_MI","AG_Soul_FF","AG_Soul_CA","AG_Soul_RC","AG_Soul_FS","AG_Soul_TS","AG_Soul_SC","AG_Soul_ST","AG_Soul_RD","AG_Soul_WD"];
const a329: string[] = ["Nimble_Soul","Casting_Soul","Critical_Soul","Expert_Soul","Robust_Soul","EM_Soul_DS","EM_Soul_CF","EM_Soul_LD","EM_Soul_TD","EM_Soul_VS","EM_Soul_EI"];
const a330: string[] = ["Nimble_Soul","Casting_Soul","Critical_Soul","Expert_Soul","Robust_Soul","NW_Soul_VN","NW_Soul_SS","NW_Soul_OB","NW_Soul_WF","NW_Soul_MO","NW_Soul_GR","NW_Soul_WS","NW_Soul_MF"];
const a331: string[] = ["Nimble_Soul","Casting_Soul","Critical_Soul","Expert_Soul","Robust_Soul","SH_Soul_HB","SH_Soul_HC","SH_Soul_CS","SH_Soul_HS","SH_Soul_CHB","SH_Soul_HRSP"];
const a332: string[] = ["Nimble_Soul","Casting_Soul","Critical_Soul","Expert_Soul","Robust_Soul","SS_Soul_FS","SS_Soul_FK","SS_Soul_SH","SS_Soul_RH","SS_Soul_RDH","SS_Soul_KH","SS_Soul_AH","SS_Soul_KW","SS_Soul_KK","SS_Soul_KN","SS_Soul_KG","SS_Soul_KR"];
const a333: string[] = ["Nimble_Soul","Casting_Soul","Critical_Soul","Expert_Soul","Robust_Soul","SKE_Soul_NB","SKE_Soul_SB","SKE_Soul_MK","SKE_Soul_DB","SKE_Soul_TG","SKE_Soul_SC","SKE_Soul_SS","SKE_Soul_SM","SKE_Soul_SLK"];
const a334: string[] = ["Nimble_Soul","Casting_Soul","Critical_Soul","Expert_Soul","Robust_Soul","SOA_Soul_BD","SOA_Soul_WT","SOA_Soul_RP","SOA_Soul_BT","SOA_Soul_MS","SOA_Soul_SS","SOA_Soul_FG"];
const a335: string[] = ["Nimble_Soul","Casting_Soul","Critical_Soul","Expert_Soul","Robust_Soul","HN_Soul_DB","HN_Soul_SB","HN_Soul_SC","HN_Soul_SP","HN_Soul_MS","HN_Soul_JT","HN_Soul_JF","HN_Soul_HD","HN_Soul_GG","HN_Soul_NV","HN_Soul_WC","HN_Soul_MB"];
const a336: string[] = ["Nimble_Soul","Casting_Soul","Critical_Soul","Expert_Soul","Robust_Soul","AT_Soul_AC","AT_Soul_FF","AT_Soul_PS","AT_Soul_QS","AT_Soul_GS","AT_Soul_RP","AT_Soul_TH","AT_Soul_FP","AT_Soul_NR"];
const a337: string[] = ["Shadow_ATK_1","Shadow_ATK_2","Shadow_ATK_3","Shadow_ATK_4","Shadow_ATK_5","Shadow_MATK_1","Shadow_MATK_2","Shadow_MATK_3","Shadow_MATK_4","Shadow_MATK_5","Shadow_CRI_1","Shadow_CRI_2","Shadow_CRI_3","Shadow_CRI_4","Shadow_CRI_5","Shadow_CAST_1","Shadow_CAST_2","Shadow_CAST_3","Shadow_CAST_4","Shadow_CAST_5","Shadow_HP_1","Shadow_HP_2","Shadow_HP_3","Shadow_HP_4","Shadow_HP_5","Shadow_SP_1","Shadow_SP_2","Shadow_SP_3","Shadow_SP_4","Shadow_SP_5"];
const a338: string[] = ["Strength3","Inteligence3","Dexterity3","Agility3","Dexterity3","Luck3"];
const a339: string[] = ["Star_Melee","Star_Range","Star_Magic"];
const a340: string[] = ["Strength5","Inteligence5","Dexterity5","Agility5","Vitality5","Luck5","M_Pow3","M_Sta3","M_Wis3","M_Spl3","M_Con3","M_Crt3"];
const a341: string[] = ["Expert_Archer3","Expert_Archer4","Expert_Archer5","Expert_Fighter3","Expert_Fighter4","Expert_Fighter5","Expert_Magician3","Expert_Magician4","Expert_Magician5"];
const a342: string[] = ["Gh_md_str","Gh_md_dex","Gh_md_int","Gh_md_vit","Gh_md_luk","Gh_md_agi"];
const a343: string[] = ["Spell3","Spell5","Attack_Delay_2","Attack_Delay_4","Expert_Archer3","Expert_Archer5","Expert_Fighter3","Expert_Fighter5","Expert_Magician3","Expert_Magician5","Skill_Delay1","Skill_Delay3"];
const a344: string[] = ["Spirit_Of_Star_04_CN","Spirit_Of_Star_05_CN","Spirit_Of_Star_06_CN","Spirit_Of_Star_07_CN"];
const a345: string[] = ["Strength3","Agility3","Inteligence3","Vitality3","Dexterity3","Luck3","Neev_STR_1","Neev_AGI_1","Neev_VIT_1","Neev_INT_1","Neev_DEX_1","Neev_LUK_1"];
const a346: string[] = ["Expert_Archer3","Expert_Archer4","Expert_Archer5","Expert_Fighter3","Expert_Fighter4","Expert_Fighter5","Expert_Magician3","Expert_Magician4","Expert_Magician5","Neev_STR_1","Neev_AGI_1","Neev_VIT_1","Neev_INT_1","Neev_DEX_1","Neev_LUK_1"];
const a347: string[] = ["DimAcc_ABC"];
const a348: string[] = ["Star_Of_MasterArcher1","Star_Of_MasterArcher2","Star_Of_MasterArcher3","Star_Of_MasterArcher4","Star_Of_MasterArcher5","Star_Of_Sharp1","Star_Of_Sharp2","Star_Of_Sharp3","Star_Of_Sharp4","Star_Of_Sharp5","Star_Of_Spell1","Star_Of_Spell2","Star_Of_Spell3","Star_Of_Spell4","Star_Of_Spell5","Star_Of_Speed1","Star_Of_Speed2","Star_Of_Speed3","Star_Of_Speed4","Star_Of_Speed5","Star_Of_Vital1","Star_Of_Vital2","Star_Of_Vital3","Star_Of_Vital4","Star_Of_Vital5"];
const a349: string[] = ["DimAcc_IQ"];
const a350: string[] = ["DimAcc_WH","DimAcc_WH_Gl"];
const a351: string[] = ["DimAcc_CD"];
const a352: string[] = ["DimAcc_MT"];
const a353: string[] = ["DimAcc_TR"];
const a354: string[] = ["DimAcc_AG"];
const a355: string[] = ["DimAcc_SHC"];
const a356: string[] = ["DimAcc_DK"];
const a357: string[] = ["DimAcc_SS"];
const a358: string[] = ["DimAcc_IG"];
const a359: string[] = ["DimAcc_HN"];
const a360: string[] = ["DimAcc_SKE"];
const a361: string[] = ["DimAcc_EM"];
const a362: string[] = ["DimAcc_SH"];
const a363: string[] = ["DimAcc_BO"];
const a364: string[] = ["DimAcc_NW"];
const a365: string[] = ["DimAcc_SA"];
const a366: string[] = ["BP9_Snow_Melee","BP9_Snow_Range","BP9_Snow_Magic"];
const a367: string[] = ["BP10_Bio_Melee"];
const a368: string[] = ["BP10_Bio_Range"];
const a369: string[] = ["BP10_Bio_Magic"];
const a370: string[] = ["Expert_Archer3","Expert_Fighter3","Expert_Magician3","Skill_Delay3","Fatal3","Caster3","Attack_Delay_3","Hit_Plus3","Spell3"];
const a371: string[] = ["Ice_F_Orb_A_Delay","Ice_F_Orb_E_Archer","Ice_F_Orb_Fatal","Ice_F_Orb_F_Spirit","Ice_F_Orb_Spell","Ice_F_Orb_A_Force","Expert_Fighter3","Expert_Archer3","Expert_Magician3"];
const a372: string[] = ["Ice_F_Orb_A_Delay","Ice_F_Orb_E_Archer","Ice_F_Orb_Fatal","Ice_F_Orb_F_Spirit","Ice_F_Orb_Spell","Expert_Fighter3","Expert_Archer3","Expert_Magician3"];
const a373: string[] = ["Acute_Jewel_1","Acute_Jewel_2","Acute_Jewel_3","Tenacity_Jewel_1","Tenacity_Jewel_2","Tenacity_Jewel_3","Master_A_Jewel_1","Master_A_Jewel_2","Master_A_Jewel_3","Mettle_Jewel_1","Mettle_Jewel_2","Mettle_Jewel_3","Magic_E_Jewel_1","Magic_E_Jewel_2","Magic_E_Jewel_3","Spell_Jewel_1","Spell_Jewel_2","Spell_Jewel_3","Adamatine_Jewel_1","Adamatine_Jewel_2","Adamatine_Jewel_3","Fierce_A_Jewel_1","Fierce_A_Jewel_2","Fierce_A_Jewel_3","Great_C_Jewel_1","Great_C_Jewel_2","Great_C_Jewel_3"];
const a374: string[] = ["Ch02_3_S_Delay","Ch02_3_Force","Ch02_3_M_Force"];
const a375: string[] = ["Ch02_2_War2","Ch02_2_Ran2","Ch02_2_Sage2","Ch02_2_Mag2","Ch02_2_Assassin2","Ch02_2_Fighter2"];
const a376: string[] = ["Ch02_1_War","Ch02_1_Ran","Ch02_1_Sage","Ch02_1_Mag","Ch02_1_Assassin","Ch02_1_Fighter"];
const a377: string[] = ["Ch02_3_Over_Power","Ch02_3_Fire_Shot","Ch02_3_Spl_Buster","Ch02_3_Mag_Storm","Ch02_3_Lukcy_Strike","Ch02_3_Special_Agent"];
const a378: string[] = ["Ch02_2_P_F","Ch02_2_M_F","Ch02_2_Mhp","Ch02_2_Msp"];
const a379: string[] = ["Ch02_1_Size_Atk","Ch02_1_Size_Matk"];
const a380: string[] = ["Ch02_3_Melee","Ch02_3_Range","Ch02_3_Spell","Ch02_3_Magic_P","Ch02_3_Critical","Ch02_3_Hit_Attack"];
const a381: string[] = ["Ch02_2_Speed","Ch02_2_Caster"];
const a382: string[] = ["Ch02_1_Def","Ch02_1_Mdef","Ch02_1_Hpsp"];
const a383: string[] = ["Ch02_3_Guard","Ch02_3_Intel"];
const a384: string[] = ["Ch02_2_Res","Ch02_2_Mres"];
const a385: string[] = ["Ch02_1_D","Ch02_1_A"];
const a386: string[] = ["Ch02_3_Phy_P","Ch02_3_Mag_P"];
const a387: string[] = ["Ch02_2_Tenacity","Ch02_2_M_Archer","Ch02_2_Spell_P","Ch02_2_M_Eessence","Ch02_2_Acute","Ch02_2_Great_A"];
const a388: string[] = ["Ch02_1_Fight_S","Ch02_1_Archer","Ch02_1_Sprit_P","Ch02_1_Magic","Ch02_1_Fatal","Ch02_1_Hit_A"];
const a389: string[] = ["Bio_Jam_Normal","Bio_Jam_Boss"];
const a390: string[] = ["Star_Of_Spirit1","Star_Of_Spirit2","Star_Of_Spirit3","Star_Of_Spirit4","Star_Of_Spirit5","Star_Of_Vital1","Star_Of_Vital2","Star_Of_Vital3","Star_Of_Vital4","Star_Of_Vital5","Star_Of_Spell1","Star_Of_Spell2","Star_Of_Spell3","Star_Of_Spell4","Star_Of_Spell5","Star_Of_Speed1","Star_Of_Speed2","Star_Of_Speed3","Star_Of_Speed4","Star_Of_Speed5","Star_Of_Sharp1","Star_Of_Sharp2","Star_Of_Sharp3","Star_Of_Sharp4","Star_Of_Sharp5","Star_Of_Mettle1","Star_Of_Mettle2","Star_Of_Mettle3","Star_Of_Mettle4","Star_Of_Mettle5","Star_Of_MasterArcher1","Star_Of_MasterArcher2","Star_Of_MasterArcher3","Star_Of_MasterArcher4","Star_Of_MasterArcher5"];
const a391: string[] = ["Orrivane_Enc_WH"];
const a392: string[] = ["Spell3","Spell5","Attack_Delay_2","Attack_Delay_4","Expert_Archer3","Expert_Archer5","Expert_Fighter3","Expert_Fighter5","Expert_Magician3","Expert_Magician5"];
const a393: string[] = ["Orrivane_Enc_ABC"];
const a394: string[] = ["Orrivane_Enc_AG"];
const a395: string[] = ["Orrivane_Enc_MT"];
const a396: string[] = ["Orrivane_Enc_DK"];
const a397: string[] = ["Orrivane_Enc_IG"];
const a398: string[] = ["Orrivane_Enc_SHC"];
const a399: string[] = ["Orrivane_Enc_BO"];
const a400: string[] = ["Orrivane_Enc_SS"];
const a401: string[] = ["Orrivane_Enc_CA"];
const a402: string[] = ["Orrivane_Enc_SKE"];
const a403: string[] = ["Orrivane_Enc_HN"];
const a404: string[] = ["Orrivane_Enc_IQ"];
const a405: string[] = ["Orrivane_Enc_TR"];
const a406: string[] = ["Orrivane_Enc_SH"];
const a407: string[] = ["Orrivane_Enc_NW"];
const a408: string[] = ["Orrivane_Enc_SOA"];
const a409: string[] = ["Orrivane_Enc_EM"];
const a410: string[] = ["Rising_Swordman","Rising_Thief","Rising_Merchant","Rising_Magician","Rising_Archer","Rising_Acolyte","Rising_Ninja","Rising_Gunner","Rising_TK_Star","Rising_TK_Soul","Rising_Summoner","Rinsing_Novice"];
const a411: string[] = ["Expert_Archer3","Expert_Fighter3","Expert_Magician3","Attack_Delay_5","Hit_Plus5","Caster5"];
const a412: string[] = ["Fierce_Rune_1","Fierce_Rune_2","Fierce_Rune_3","Great_Rune_1","Great_Rune_2","Great_Rune_3","Acute_Rune_1","Acute_Rune_2","Acute_Rune_3","Sharp_Rune_1","Sharp_Rune_2","Sharp_Rune_3","Magic_Rune_1","Magic_Rune_2","Magic_Rune_3","Spell_Rune_1","Spell_Rune_2","Spell_Rune_3","Health_Rune_1","Health_Rune_2","Health_Rune_3","Soul_Rune_1","Soul_Rune_2","Soul_Rune_3"];
const a413: string[] = ["Strength3","Strength4","Strength5","Agility3","Agility4","Agility5","Inteligence3","Inteligence4","Inteligence5","Vitality3","Vitality4","Vitality5"];
const a414: string[] = ["Force3","Intellect3","Fortune3","Swiftness3","Tough3","Artful3"];
const a415: string[] = ["Nimble_Soul","Casting_Soul","Critical_Soul","Expert_Soul","Robust_Soul"];
const a416: string[] = ["Strength5","Inteligence5","Vitality5","Agility5","Dexterity5","Luck5","M_Pow3","M_Sta3","M_Wis3","M_Spl3","M_Con3","M_Crt3"];
const a417: string[] = ["Glacier_F_Orb_1","Glacier_F_Orb_2","Glacier_F_Orb_3","Glacier_F_Orb_4","Glacier_F_Orb_5","Glacier_F_Orb_6","Glacier_F_Orb_7","Glacier_F_Orb_8","Glacier_F_Orb_9","Glacier_F_Orb_10","Glacier_F_Orb_11","Glacier_F_Orb_12","Glacier_F_Orb_13","Glacier_F_Orb_14","Glacier_F_Orb_15","Glacier_F_Orb_16","Glacier_F_Orb_17","Glacier_F_Orb_18","Glacier_F_Orb_19","Glacier_F_Orb_20","Glacier_F_Orb_21","Glacier_F_Orb_22","Glacier_F_Orb_23","Glacier_F_Orb_24","Glacier_F_Orb_25","Glacier_F_Orb_26","Glacier_F_Orb_27","Glacier_F_Orb_28","Glacier_F_Orb_29","Glacier_F_Orb_30","Glacier_F_Orb_31","Glacier_F_Orb_32","Glacier_F_Orb_33","Glacier_F_Orb_34","Glacier_F_Orb_35","Glacier_F_Orb_36","Glacier_F_Orb_37","Glacier_F_Orb_38","Glacier_F_Orb_39","Glacier_F_Orb_40","Glacier_F_Orb_41","Glacier_F_Orb_42","Glacier_F_Orb_43","Glacier_F_Orb_44","Glacier_F_Orb_45","Glacier_F_Orb_46","Glacier_F_Orb_47","Glacier_F_Orb_48","Glacier_F_Orb_49","Glacier_F_Orb_50","Glacier_F_Orb_51","Glacier_F_Orb_52","Glacier_F_Orb_53","Glacier_F_Orb_54","Glacier_F_Orb_55","Glacier_F_Orb_56","Glacier_F_Orb_57","Glacier_F_Orb_58","Glacier_F_Orb_59","Glacier_F_Orb_60","Glacier_F_Orb_61","Glacier_F_Orb_62","Glacier_F_Orb_63","Glacier_F_Orb_64","Glacier_F_Orb_65","Glacier_F_Orb_66","Glacier_F_Orb_67","Glacier_F_Orb_68","Glacier_F_Orb_69","Glacier_F_Orb_70","Glacier_F_Orb_71","Glacier_F_Orb_72","Glacier_F_Orb_73","Glacier_F_Orb_74","Glacier_F_Orb_75","Glacier_F_Orb_76","Glacier_F_Orb_77","Glacier_F_Orb_78","Glacier_F_Orb_79","Glacier_F_Orb_80","Glacier_F_Orb_81","Glacier_F_Orb_82","Glacier_F_Orb_83","Glacier_F_Orb_84","Glacier_F_Orb_85","Glacier_F_Orb_86","Glacier_F_Orb_87","Glacier_F_Orb_88","Glacier_F_Orb_89","Glacier_F_Orb_90","Glacier_F_Orb_91","Glacier_F_Orb_92","Glacier_F_Orb_93","Glacier_F_Orb_94","Glacier_F_Orb_95","Glacier_F_Orb_96","Glacier_F_Orb_97","Glacier_F_Orb_98","Glacier_F_Orb_99","Glacier_F_Orb_100","Glacier_F_Orb_101","Glacier_F_Orb_102","Glacier_F_Orb_103","Glacier_F_Orb_104","Glacier_F_Orb_105","Glacier_F_Orb_106","Glacier_F_Orb_107","Glacier_F_Orb_108","Glacier_F_Orb_109","Glacier_F_Orb_110","Glacier_F_Orb_111","Glacier_F_Orb_112","Glacier_F_Orb_113","Glacier_F_Orb_114","Glacier_F_Orb_115","Glacier_F_Orb_116","Glacier_F_Orb_117","Glacier_F_Orb_118","Glacier_F_Orb_119","Glacier_F_Orb_120","Glacier_F_Orb_121","Glacier_F_Orb_122","Glacier_F_Orb_123","Glacier_F_Orb_124","Glacier_F_Orb_125","Glacier_F_Orb_126","Glacier_F_Orb_127","Glacier_F_Orb_128","Glacier_F_Orb_129","Glacier_F_Orb_130","Glacier_F_Orb_131","Glacier_F_Orb_132","Glacier_F_Orb_133","Glacier_F_Orb_134","Glacier_F_Orb_135","Glacier_F_Orb_136","Glacier_F_Orb_137","Glacier_F_Orb_138","Glacier_F_Orb_139","Glacier_F_Orb_140","Glacier_F_Orb_141","Glacier_F_Orb_142","Glacier_F_Orb_143","Glacier_F_Orb_144","Glacier_F_Orb_145","Glacier_F_Orb_146","Glacier_F_Orb_147","Glacier_F_Orb_148","Glacier_F_Orb_149","Glacier_F_Orb_162","Glacier_F_Orb_163","Glacier_F_Orb_164","Glacier_F_Orb_165","Glacier_F_Orb_166","Glacier_F_Orb_167"];
const a418: string[] = ["M_Pow3","M_Sta3","M_Wis3","M_Spl3","M_Con3","M_Crt3","Strength5","Agility5","Vitality5","Inteligence5","Dexterity5","Luck5","Star_Of_Spirit1","Star_Of_Spirit2","Star_Of_Spirit3","Star_Of_Spirit4","Star_Of_Spirit5","Star_Of_Vital1","Star_Of_Vital2","Star_Of_Vital3","Star_Of_Vital4","Star_Of_Vital5","Star_Of_Spell1","Star_Of_Spell2","Star_Of_Spell3","Star_Of_Spell4","Star_Of_Spell5","Star_Of_Speed1","Star_Of_Speed2","Star_Of_Speed3","Star_Of_Speed4","Star_Of_Speed5","Star_Of_Sharp1","Star_Of_Sharp2","Star_Of_Sharp3","Star_Of_Sharp4","Star_Of_Sharp5","Star_Of_Mettle1","Star_Of_Mettle2","Star_Of_Mettle3","Star_Of_Mettle4","Star_Of_Mettle5","Star_Of_MasterArcher1","Star_Of_MasterArcher2","Star_Of_MasterArcher3","Star_Of_MasterArcher4","Star_Of_MasterArcher5"];
const a419: string[] = ["Summer_Cool_Lv3"];
const a420: string[] = ["Warrior_Orb_15","Shooter_Orb_15","Magician_Orb_15"];
const a421: string[] = ["Pow_Assist","Pow_Enforce","SPL_Assist","SPL_Enforce","STA_Assist","STA_Enforce","WIS_Assist","WIS_Enforce","CON_Assist","CON_Enforce_Melee","CON_Enforce_Magic","CRT_Assist","CRT_Enforce"];
const a422: string[] = ["Pow_Brooch_1","Pow_Brooch_2","Pow_Brooch_3","Pow_Brooch_4","Pow_Brooch_5","Dex_Brooch_1","Dex_Brooch_2","Dex_Brooch_3","Dex_Brooch_4","Dex_Brooch_5","Lucky_Brooch_1","Lucky_Brooch_2","Lucky_Brooch_3","Lucky_Brooch_4","Lucky_Brooch_5","Magical_Brooch_1","Magical_Brooch_2","Magical_Brooch_3","Magical_Brooch_4","Magical_Brooch_5","Wis_Brooch_1","Wis_Brooch_2","Wis_Brooch_3","Wis_Brooch_4","Wis_Brooch_5"];
const a423: string[] = ["Con_Button_1","Con_Button_2","Con_Button_3","Health_Button_1","Health_Button_2","Health_Button_3","Intellic_Button_1","Intellic_Button_2","Intellic_Button_3","Agile_Button_1","Agile_Button_2","Agile_Button_3","Fatal_Button_1","Fatal_Button_2","Fatal_Button_3","M_Essen_Button_1","M_Essen_Button_2","M_Essen_Button_3"];
const a424: string[] = ["Strength1","Strength2","Strength3","Strength4","Strength5","Inteligence1","Inteligence2","Inteligence3","Inteligence4","Inteligence5","Vitality1","Vitality2","Vitality3","Vitality4","Vitality5","Luck1","Luck2","Luck3","Luck4","Luck5","Power_1","Power_2","Power_3","Spell_1","Spell_2","Spell_3","Concentration_1","Concentration_2","Concentration_3","Stamina_1","Stamina_2","Stamina_3","Wisdom_1","Wisdom_2","Wisdom_3","Creative_1","Creative_2","Creative_3"];
const a425: string[] = ["Pow_Jewel_1","Pow_Jewel_2","Pow_Jewel_3","Pow_Jewel_4","Pow_Jewel_5","Dex_Jewel_1","Dex_Jewel_2","Dex_Jewel_3","Dex_Jewel_4","Dex_Jewel_5","Lucky_Jewel_1","Lucky_Jewel_2","Lucky_Jewel_3","Lucky_Jewel_4","Lucky_Jewel_5","Magical_Jewel_1","Magical_Jewel_2","Magical_Jewel_3","Magical_Jewel_4","Magical_Jewel_5","Wis_Jewel_1","Wis_Jewel_2","Wis_Jewel_3","Wis_Jewel_4","Wis_Jewel_5"];
const a426: string[] = ["Fatal3","Expert_Fighter3","Expert_Magician3","Expert_Archer3","Con_Bead_1","Con_Bead_2","Con_Bead_3","Health_Bead_1","Health_Bead_2","Health_Bead_3","Fatal_Bead_1","Fatal_Bead_2","Fatal_Bead_3","M_Essen_Bead_1","M_Essen_Bead_2","M_Essen_Bead_3","Intellic_Bead_1","Intellic_Bead_2","Intellic_Bead_3","Agile_Bead_1","Agile_Bead_2","Agile_Bead_3"];
const a427: string[] = ["Spell1","Spell2","Spell3","Expert_Archer1","Expert_Archer2","Expert_Archer3","Expert_Fighter1","Expert_Fighter2","Expert_Fighter3","STR3INT","AGI3LUK","INT3DEX","VIT3AGI","DEX3VIT","LUK3STR"];
const a428: string[] = ["Barmund_Pow1","Barmund_Pow2","Barmund_Pow3","Barmund_Spl1","Barmund_Spl2","Barmund_Spl3","Barmund_Con1","Barmund_Con2","Barmund_Con3","Barmund_Crt1","Barmund_Crt2","Barmund_Crt3","Barmund_Wis1","Barmund_Wis2","Barmund_Wis3","Barmund_Sta1","Barmund_Sta2","Barmund_Sta3"];
const a429: string[] = ["Ba_Pow1","Ba_Pow2","Ba_Pow3","Ba_Pow4","Ba_Pow5","Ba_Con1","Ba_Con2","Ba_Con3","Ba_Con4","Ba_Con5","Ba_Crt1","Ba_Crt2","Ba_Crt3","Ba_Crt4","Ba_Crt5","Ba_Sta1","Ba_Sta2","Ba_Sta3","Ba_Sta4","Ba_Spl1","Ba_Spl2","Ba_Spl3","Ba_Spl4","Ba_Spl5","Ba_Wis1","Ba_Wis2","Ba_Wis3","Ba_Wis4","Ba_Wis5"];
const a430: string[] = ["Spell3","Spell5","Attack_Delay_2","Attack_Delay_4","Expert_Archer3","Expert_Archer5","Expert_Fighter3","Expert_Fighter5","Expert_Magician3","Expert_Magician5","Star_Of_MasterArcher1","Star_Of_MasterArcher2","Star_Of_MasterArcher3","Star_Of_MasterArcher4","Star_Of_MasterArcher5","Star_Of_Mettle1","Star_Of_Mettle2","Star_Of_Mettle3","Star_Of_Mettle4","Star_Of_Mettle5","Star_Of_Sharp1","Star_Of_Sharp2","Star_Of_Sharp3","Star_Of_Sharp4","Star_Of_Sharp5","Star_Of_Speed1","Star_Of_Speed2","Star_Of_Speed3","Star_Of_Speed4","Star_Of_Speed5","Star_Of_Spell1","Star_Of_Spell2","Star_Of_Spell3","Star_Of_Spell4","Star_Of_Spell5","Star_Of_Spirit1","Star_Of_Spirit2","Star_Of_Spirit3","Star_Of_Spirit4","Star_Of_Spirit5","Star_Of_Vital1","Star_Of_Vital2","Star_Of_Vital3","Star_Of_Vital4","Star_Of_Vital5"];
const a431: string[] = ["Evt_HonorEnc_A"];
const a432: string[] = ["Evt_HonorEnc_Melee","Evt_HonorEnc_Range","Evt_HonorEnc_Magic"];
const a433: string[] = ["Expert_Fighter3","Expert_Fighter5","Expert_Archer3","Expert_Archer5","Expert_Magician3","Expert_Magician5","Spell3","Spell5","Attack_Delay_2","Attack_Delay_4","Skill_Delay1","Skill_Delay3"];
const a434: string[] = ["Expert_Archer1","Expert_Archer2","Expert_Archer3","Expert_Archer4","Expert_Archer5","Expert_Fighter1","Expert_Fighter2","Expert_Fighter3","Expert_Fighter4","Expert_Fighter5","Expert_Magician1","Expert_Magician2","Expert_Magician3","Expert_Magician4","Expert_Magician5","Neev_STR_1","Neev_AGI_1","Neev_INT_1","Neev_DEX_1","Neev_LUK_1","Neev_VIT_1"];

export const RefEnchantTable: { name: string; enchants: (string[] | null)[] }[] = [
  { name: "Ny27_Baphomet_th", enchants: [null, a0, a1, a2] },
  { name: "IW_B_T_Sword", enchants: [null, a3, a4, a5] },
  { name: "HB_B_T_Spear", enchants: [null, a3, a4, a5] },
  { name: "BC_B_Spear", enchants: [null, a3, a4, a5] },
  { name: "PG_B_Sword", enchants: [null, a3, a4, a5] },
  { name: "PT_B_Axe", enchants: [null, a3, a4, a5] },
  { name: "AK_B_Mace", enchants: [null, a3, a4, a5] },
  { name: "AC_B_Club", enchants: [null, a3, a4, a5] },
  { name: "HS_T_Sword", enchants: [null, a3, a4, a5] },
  { name: "RC_B_Katar", enchants: [null, a3, a4, a5] },
  { name: "CA_B_Katar", enchants: [null, a3, a4, a5] },
  { name: "TB_B_Bow", enchants: [null, a3, a4, a5] },
  { name: "MF_B_Dagger", enchants: [null, a3, a4, a5] },
  { name: "CS_B_Staff", enchants: [null, a3, a4, a5] },
  { name: "CJ_B_Staff", enchants: [null, a3, a4, a5] },
  { name: "SB_B_Book", enchants: [null, a3, a4, a5] },
  { name: "ES_B_Stick", enchants: [null, a3, a4, a5] },
  { name: "AN_B_Wand", enchants: [null, a3, a4, a5] },
  { name: "DD_B_Mace", enchants: [null, a3, a4, a5] },
  { name: "PS_B_Knuckle", enchants: [null, a3, a4, a5] },
  { name: "CP_B_Knuckle", enchants: [null, a3, a4, a5] },
  { name: "AS_B_Bow", enchants: [null, a3, a4, a5] },
  { name: "SB_B_Bow", enchants: [null, a3, a4, a5] },
  { name: "RS_B_Violin", enchants: [null, a3, a4, a5] },
  { name: "RS_B_Whip", enchants: [null, a3, a4, a5] },
  { name: "MV_B_Violin", enchants: [null, a3, a4, a5] },
  { name: "MV_B_Whip", enchants: [null, a3, a4, a5] },
  { name: "ML_B_Book", enchants: [null, a3, a4, a5] },
  { name: "SS_B_Book", enchants: [null, a3, a4, a5] },
  { name: "EC_B_Staff", enchants: [null, a3, a4, a5] },
  { name: "ES_B_Staff", enchants: [null, a3, a4, a5] },
  { name: "FCH_B_Huuma", enchants: [null, a3, a4, a5] },
  { name: "SN_B_Huuma", enchants: [null, a3, a4, a5] },
  { name: "GB_B_Fox", enchants: [null, a3, a4, a5] },
  { name: "SP_B_Fox", enchants: [null, a3, a4, a5] },
  { name: "DF_B_Revolver", enchants: [null, a3, a4, a5] },
  { name: "FR_B_Gatling", enchants: [null, a3, a4, a5] },
  { name: "SI_B_Saber", enchants: [null, a3, a4, a5] },
  { name: "SP_B_Saber", enchants: [null, a3, a4, a5] },
  { name: "SN_B_Dagger", enchants: [null, a3, a4, a5] },
  { name: "SN_B_Wand", enchants: [null, a3, a4, a5] },
  { name: "Lush_Rose", enchants: [null, null, a6, a7] },
  { name: "Celines_Ribbon", enchants: [null, null, a6, a7] },
  { name: "Mace_Of_Judgement", enchants: [null, null, a8, a8] },
  { name: "Mace_Of_Judgement2", enchants: [null, a9, a10, a11] },
  { name: "Robe_Of_Judgement", enchants: [null, a12, a12, a12] },
  { name: "Shawl_Of_Judgement", enchants: [null, a13, a13, a13] },
  { name: "Shoes_Of_Judgement", enchants: [null, a14, a14, a14] },
  { name: "Dark_Rose", enchants: [null, null, a15, a15] },
  { name: "Just_Finish", enchants: [null, null, a15, a15] },
  { name: "Holy_Stick", enchants: [null, null, a15, a15] },
  { name: "Katar_170", enchants: [null, null, a15, a15] },
  { name: "Krishna", enchants: [null, null, a15, a15] },
  { name: "Two_Hand_Spear_170", enchants: [null, null, a15, a15] },
  { name: "Staff_170", enchants: [null, null, a15, a15] },
  { name: "Cakram", enchants: [null, null, a15, a15] },
  { name: "House_Auger", enchants: [null, null, a15, a15] },
  { name: "Thorn_Staff_", enchants: [null, null, a15, a15] },
  { name: "Kronos", enchants: [null, null, a15, a15] },
  { name: "Balistar_IL", enchants: [null, null, a15, a15] },
  { name: "Burning_Rose", enchants: [null, null, a15, a15] },
  { name: "Twin_Edge_B", enchants: [null, null, null, a15] },
  { name: "Twin_Edge_R", enchants: [null, null, null, a15] },
  { name: "Death_Guidance", enchants: [null, null, a15, a15] },
  { name: "Destruction_Rod", enchants: [null, null, a15, a15] },
  { name: "Poison_Forged_Spear", enchants: [null, null, null, a15] },
  { name: "Revenger", enchants: [null, null, a15, a15] },
  { name: "Bazerald", enchants: [null, null, a15, a15] },
  { name: "Sealed_Evil_Sword", enchants: [null, null, a15, a15] },
  { name: "Black_Wing", enchants: [null, null, a15, a15] },
  { name: "Ex_Y_Model_Foxtail", enchants: [null, a15, a15, a15] },
  { name: "Magical_Y_Foxtail", enchants: [null, a15, a15, a15] },
  { name: "Gungnir_", enchants: [null, null, a15, a15] },
  { name: "Golden_Ninja_Suit", enchants: [null, a16, a16, a16] },
  { name: "Golden_Scarf", enchants: [null, a16, a16, a16] },
  { name: "CUSTOM_Racing_Shoes", enchants: [null, null, a17, a17] },
  { name: "Tree_Of_Sprout_JP", enchants: [null, a6, a6, a18] },
  { name: "Tengu_Scroll", enchants: [null, a6, a6, a18] },
  { name: "Royalguard_Necklace", enchants: [null, a6, a6, a18] },
  { name: "Protect_cloth", enchants: [null, a6, a6, a18] },
  { name: "Heart_Card_In_Mouth", enchants: [null, a6, a6, a18] },
  { name: "Fallen Angel Wing [1]", enchants: [null, a19, a19, a19] },
  { name: "Excelion_Suit", enchants: [null, a20, a20, a20] },
  { name: "Excelion_Wing", enchants: [null, a21, a21, a21] },
  { name: "Racing_C_Mecha", enchants: [null, a22, a23, a6] },
  { name: "Racing_C_Gene", enchants: [null, a24, a23, a6] },
  { name: "Racing_C_Cross", enchants: [null, a25, a23, a6] },
  { name: "Racing_C_Chaser", enchants: [null, a26, a23, a6] },
  { name: "Racing_C_Warlock", enchants: [null, a27, a23, a6] },
  { name: "Racing_C_Sorcer", enchants: [null, a28, a23, a6] },
  { name: "Racing_C_Rune", enchants: [null, a29, a23, a6] },
  { name: "Racing_C_Royal", enchants: [null, a30, a23, a6] },
  { name: "Racing_C_Bishop", enchants: [null, a31, a23, a6] },
  { name: "Racing_C_Sura", enchants: [null, a32, a23, a6] },
  { name: "Racing_C_Ranger", enchants: [null, a33, a23, a6] },
  { name: "Racing_C_Mins", enchants: [null, a34, a23, a6] },
  { name: "Racing_C_Wander", enchants: [null, a34, a23, a6] },
  { name: "Racing_C_Gunner", enchants: [null, a35, a23, a6] },
  { name: "Racing_C_Ninja", enchants: [null, a36, a23, a6] },
  { name: "Racing_C_Super", enchants: [null, a37, a23, a6] },
  { name: "Racing_C_Doram", enchants: [null, a38, a23, a6] },
  { name: "Racing_C_Star", enchants: [null, a39, a23, a6] },
  { name: "Racing_C_Soul", enchants: [null, a40, a23, a6] },
  { name: "Subject_CapeRange_TH", enchants: [null, a41, a41, a41] },
  { name: "Subject_CapeMagic_TH", enchants: [null, a41, a41, a41] },
  { name: "Subject_CapeMelee_TH", enchants: [null, a41, a41, a41] },
  { name: "Illusion_Armor_A", enchants: [null, a42, a42, a42] },
  { name: "Illusion_Armor_B", enchants: [null, a42, a42, a42] },
  { name: "Illusion_Engine_A", enchants: [null, a43, a43, a43] },
  { name: "Illusion_Engine_B", enchants: [null, a43, a43, a43] },
  { name: "Illusion_Leg_A", enchants: [null, a44, a44, a44] },
  { name: "Illusion_Leg_B", enchants: [null, a44, a44, a44] },
  { name: "Illusion_B_R", enchants: [null, a45, a45, a45] },
  { name: "Illusion_BC_R", enchants: [null, a45, a45, a45] },
  { name: "Illusion_B_L", enchants: [null, a46, a46, a46] },
  { name: "Illusion_BC_L", enchants: [null, a46, a46, a46] },
  { name: "Illusion_Shield_A", enchants: [null, a47, a47, a47] },
  { name: "Illusion_Shield_B", enchants: [null, a47, a47, a47] },
  { name: "[Upgrade] Illusion Ring [1]", enchants: [null, a48, a48, a48] },
  { name: "Secret Illusion Ring [1]", enchants: [null, a49, a48, a48] },
  { name: "Auto_Armor_A", enchants: [null, a50, a50, a50] },
  { name: "Auto_Armor_B", enchants: [null, a50, a50, a50] },
  { name: "Auto_Engine_A", enchants: [null, a51, a51, a51] },
  { name: "Auto_Engine_B", enchants: [null, a51, a51, a51] },
  { name: "Auto_Leg_A", enchants: [null, a52, a52, a52] },
  { name: "Auto_Leg_B", enchants: [null, a52, a52, a52] },
  { name: "Auto_B_R", enchants: [null, a53, a53, a53] },
  { name: "Auto_B_L", enchants: [null, a54, a54, a54] },
  { name: "Auto_BC_R", enchants: [null, a53, a53, a53] },
  { name: "Auto_BC_L", enchants: [null, a54, a54, a54] },
  { name: "aegisName_490565", enchants: [null, a55, a55, a55] },
  { name: "Temporal_Cape_TW_LT", enchants: [null, a56, a57, a57] },
  { name: "Temporal_Boots_LT_TW", enchants: [null, null, a58, a59] },
  { name: "Temporal_Boots_TW", enchants: [null, null, a58, a60] },
  { name: "Temporal_Str_Boots", enchants: [null, null, a58, a60] },
  { name: "Temporal_Int_Boots", enchants: [null, null, a58, a60] },
  { name: "Temporal_Agi_Boots", enchants: [null, null, a58, a60] },
  { name: "Temporal_Vit_Boots", enchants: [null, null, a58, a60] },
  { name: "Temporal_Dex_Boots", enchants: [null, null, a58, a60] },
  { name: "Temporal_Luk_Boots", enchants: [null, null, a58, a60] },
  { name: "Temporal_Str_Boots_", enchants: [null, null, a58, a60] },
  { name: "Temporal_Int_Boots_", enchants: [null, null, a58, a60] },
  { name: "Temporal_Agi_Boots_", enchants: [null, null, a58, a60] },
  { name: "Temporal_Vit_Boots_", enchants: [null, null, a58, a60] },
  { name: "Temporal_Dex_Boots_", enchants: [null, null, a58, a60] },
  { name: "Temporal_Luk_Boots_", enchants: [null, null, a58, a60] },
  { name: "Modify_Str_Boots", enchants: [null, null, a58, a60] },
  { name: "Modify_Int_Boots", enchants: [null, null, a58, a60] },
  { name: "Modify_Agi_Boots", enchants: [null, null, a58, a60] },
  { name: "Modify_Vit_Boots", enchants: [null, null, a58, a60] },
  { name: "Modify_Dex_Boots", enchants: [null, null, a58, a60] },
  { name: "Modify_Luk_Boots", enchants: [null, null, a58, a60] },
  { name: "Modify_Str_Boots_", enchants: [null, null, a58, a60] },
  { name: "Modify_Int_Boots_", enchants: [null, null, a58, a60] },
  { name: "Modify_Agi_Boots_", enchants: [null, null, a58, a60] },
  { name: "Modify_Vit_Boots_", enchants: [null, null, a58, a60] },
  { name: "Modify_Dex_Boots_", enchants: [null, null, a58, a60] },
  { name: "Modify_Luk_Boots_", enchants: [null, null, a58, a60] },
  { name: "Schmidt_Manteau", enchants: [null, a61, a61, a61] },
  { name: "Schmidt_Insignia_Str", enchants: [null, a62, a63, a64] },
  { name: "Schmidt_Insignia_Int", enchants: [null, a62, a63, a64] },
  { name: "Schmidt_Insignia_Agi", enchants: [null, a62, a63, a64] },
  { name: "Schmidt_Insignia_Vit", enchants: [null, a62, a63, a64] },
  { name: "Schmidt_Insignia_Dex", enchants: [null, a62, a63, a64] },
  { name: "Schmidt_Insignia_Luk", enchants: [null, a62, a63, a64] },
  { name: "TimeOverloadRing_TW", enchants: [null, a62, a63, a64] },
  { name: "Exotic_Temp_Ring_LT", enchants: [null, a62, a63, a64] },
  { name: "Temporal_Ring", enchants: [null, a62, a63, a64] },
  { name: "Twin Cannon", enchants: [null, a65, a65, a65] },
  { name: "Twin_Canon_TH_LT", enchants: [null, a65, a65, a65] },
  { name: "Temporal_Ring_TW", enchants: [null, null, null, a66] },
  { name: "Temporal_Ring_LT_TH", enchants: [null, null, null, a66] },
  { name: "Earring_Of_Sarah_L", enchants: [null, null, a67, a68] },
  { name: "Earring_Of_Sarah_R", enchants: [null, null, a67, a68] },
  { name: "White_Wing_Suits", enchants: [null, a69, a69, a69] },
  { name: "White_Wing_Manteau", enchants: [null, a70, a70, a70] },
  { name: "White_Wing_Brooch", enchants: [null, null, null, a71] },
  { name: "Vigilante_Bedge", enchants: [null, null, a71, a71] },
  { name: "Vigilante_Suits", enchants: [null, a71, a71, a71] },
  { name: "Upgrade_Part_Engine", enchants: [null, a71, a71, a71] },
  { name: "Supplement_Part_Dex", enchants: [null, null, a71, a72] },
  { name: "Old_Rune_Circlet", enchants: [null, a73, a74, a74] },
  { name: "Old_Mitra", enchants: [null, a73, a74, a74] },
  { name: "Old_Driver_Band_R", enchants: [null, a73, a74, a74] },
  { name: "Old_Driver_Band_Y", enchants: [null, a73, a74, a74] },
  { name: "Old_Shadow_Handicraft", enchants: [null, a73, a74, a74] },
  { name: "Old_Minstrel_Song_Hat", enchants: [null, a73, a74, a74] },
  { name: "Old_Midas_Whisper", enchants: [null, a73, a74, a74] },
  { name: "Old_Magic_Stone_Hat", enchants: [null, a73, a74, a74] },
  { name: "Old_Blazing_Soul", enchants: [null, a73, a74, a74] },
  { name: "Old_Wind_Whisper", enchants: [null, a73, a74, a74] },
  { name: "Old_Dying_Swan", enchants: [null, a73, a74, a74] },
  { name: "Old_Circlet_Of_Bone", enchants: [null, a73, a74, a74] },
  { name: "Old_Protect_Of_Crown", enchants: [null, a73, a74, a74] },
  { name: "Old_Camo_RabbitHood", enchants: [null, a73, a74, a74] },
  { name: "S_Circlet_Of_Time_RK", enchants: [null, a75, a76, a74] },
  { name: "S_Circlet_Of_Time_LG", enchants: [null, a75, a76, a74] },
  { name: "S_Circlet_Of_Time_NC", enchants: [null, a75, a76, a74] },
  { name: "S_Circlet_Of_Time_GN", enchants: [null, a75, a76, a74] },
  { name: "S_Circlet_Of_Time_GC", enchants: [null, a75, a76, a74] },
  { name: "S_Circlet_Of_Time_SU", enchants: [null, a75, a76, a74] },
  { name: "S_Circlet_Of_Time_SC", enchants: [null, a75, a76, a74] },
  { name: "S_Circlet_Of_Time_AB", enchants: [null, a75, a76, a74] },
  { name: "S_Circlet_Of_Time_SR", enchants: [null, a75, a76, a74] },
  { name: "S_Circlet_Of_Time_WL", enchants: [null, a75, a76, a74] },
  { name: "S_Circlet_Of_Time_SO", enchants: [null, a75, a76, a74] },
  { name: "S_Circlet_Of_Time_RA", enchants: [null, a75, a76, a74] },
  { name: "S_Circlet_Of_Time_WM", enchants: [null, a75, a76, a74] },
  { name: "S_Circlet_Of_Time_SJ", enchants: [null, a75, a76, a74] },
  { name: "S_Circlet_Of_Time_SP", enchants: [null, a75, a76, a74] },
  { name: "S_Circlet_Of_Time_RL", enchants: [null, a75, a76, a74] },
  { name: "S_Circlet_Of_Time_OB", enchants: [null, a75, a76, a74] },
  { name: "S_Circlet_Of_Time_KG", enchants: [null, a75, a76, a74] },
  { name: "S_Circlet_Of_Time_NV", enchants: [null, a75, a76, a74] },
  { name: "S_Circlet_Of_Time_SU", enchants: [null, a75, a76, a74] },
  { name: "S_Circlet_Of_Time_KR", enchants: [null, a75, a76, a74] },
  { name: "Sharp_Star_Bow", enchants: [null, null, a77, a78] },
  { name: "Aiming_Bow", enchants: [null, null, a77, a78] },
  { name: "Falken_Shooter", enchants: [null, null, a77, a78] },
  { name: "Wind_Gale", enchants: [null, null, a77, a78] },
  { name: "Farthezan", enchants: [null, null, a77, a78] },
  { name: "Estal", enchants: [null, null, a77, a78] },
  { name: "Heart_Whip", enchants: [null, null, a77, a78] },
  { name: "Reaper_Cross", enchants: [null, null, a77, a78] },
  { name: "Jack_The_Knife", enchants: [null, null, a77, a78] },
  { name: "Antique_Cello", enchants: [null, null, a77, a78] },
  { name: "Fortrage", enchants: [null, null, a77, a78] },
  { name: "Harve", enchants: [null, null, a77, a78] },
  { name: "Argen_Blanco", enchants: [null, null, a77, a78] },
  { name: "Judgement_Slasher", enchants: [null, null, a77, a78] },
  { name: "Rapid_Fire_C_Bow", enchants: [null, null, a77, a78] },
  { name: "Volar", enchants: [null, null, a77, a78] },
  { name: "Vernan", enchants: [null, null, a77, a78] },
  { name: "Crimson_Rose_Stick", enchants: [null, null, a77, a78] },
  { name: "Psychic_Spear_Rod", enchants: [null, null, a77, a78] },
  { name: "Dust_Grave", enchants: [null, null, a77, a78] },
  { name: "Ponitendtia", enchants: [null, null, a77, a78] },
  { name: "Scarlet_Ribbon", enchants: [null, null, a77, a78] },
  { name: "Agudo_Filo", enchants: [null, null, a77, a78] },
  { name: "Maxi_Spanner", enchants: [null, null, a77, a78] },
  { name: "Engine_Pilebuncker", enchants: [null, null, a77, a78] },
  { name: "Coolant_Injection", enchants: [null, null, a77, a78] },
  { name: "Gene_Rod", enchants: [null, null, a77, a78] },
  { name: "Lucis_Flail", enchants: [null, null, a77, a78] },
  { name: "Bright_Mace", enchants: [null, null, a77, a78] },
  { name: "Adorare_Staff", enchants: [null, null, a77, a78] },
  { name: "Gravitation_Staff", enchants: [null, null, a77, a78] },
  { name: "Staff_Of_Miracle", enchants: [null, null, a77, a78] },
  { name: "Golden_Wrench", enchants: [null, null, a77, a78] },
  { name: "Boltigin", enchants: [null, null, a77, a78] },
  { name: "Combo_Fist", enchants: [null, null, a77, a78] },
  { name: "Asura_Bandage", enchants: [null, null, a77, a78] },
  { name: "Platinum_Dagger", enchants: [null, null, a77, a78] },
  { name: "Black_Circle", enchants: [null, null, a77, a78] },
  { name: "Headband_Of_Power_IL", enchants: [null, null, a79, a80] },
  { name: "Apple_Of_Archer_IL", enchants: [null, null, a79, a80] },
  { name: "Fancy_Flower_IL", enchants: [null, null, a79, a80] },
  { name: "Goibne_Helmet_IL", enchants: [null, null, a79, a80] },
  { name: "Herald_Of_GOD_IL", enchants: [null, null, a79, a80] },
  { name: "Morpheus_Hood_IL", enchants: [null, null, a79, a80] },
  { name: "Boots_IL", enchants: [null, null, a79, a80] },
  { name: "Shoes_IL", enchants: [null, null, a79, a80] },
  { name: "Muffler_IL", enchants: [null, null, a79, a80] },
  { name: "Siver_Guard_IL", enchants: [null, null, a79, a80] },
  { name: "Sprint_Mail_IL", enchants: [null, null, a79, a80] },
  { name: "Sprint_Shoes_IL", enchants: [null, null, a79, a80] },
  { name: "Sprint_Glove_IL", enchants: [null, null, a81, a81] },
  { name: "Sprint_Ring_IL", enchants: [null, null, a81, a81] },
  { name: "Robe_Of_Flattery", enchants: [null, null, a82, a82] },
  { name: "Robe_Of_Vituperation", enchants: [null, null, a82, a82] },
  { name: "FaceWorm_Skin_", enchants: [null, a83, a64, a64] },
  { name: "Archangel_Wing", enchants: [null, null, null, a84] },
  { name: "Sin_Necklace_R", enchants: [null, null, a85, a86] },
  { name: "Sin_Ring_R", enchants: [null, null, a85, a86] },
  { name: "Sin_Necklace_E", enchants: [null, null, a85, a86] },
  { name: "Sin_Ring_E", enchants: [null, null, a85, a86] },
  { name: "Sin_Necklace_T", enchants: [null, null, a85, a86] },
  { name: "Sin_Ring_T", enchants: [null, null, a85, a86] },
  { name: "Sin_Necklace_A", enchants: [null, null, a85, a86] },
  { name: "Sin_Ring_A", enchants: [null, null, a85, a86] },
  { name: "Sin_Necklace_S", enchants: [null, null, a85, a86] },
  { name: "Sin_Ring_S", enchants: [null, null, a85, a86] },
  { name: "Sin_Necklace_O", enchants: [null, null, a85, a86] },
  { name: "Sin_Ring_O", enchants: [null, null, a85, a86] },
  { name: "Cassock_Manteau", enchants: [null, a87, a87, a87] },
  { name: "Cassock_Boots", enchants: [null, a87, a87, a87] },
  { name: "CassockA_STR", enchants: [null, a87, a87, a88] },
  { name: "CassockA_AGI", enchants: [null, a87, a87, a88] },
  { name: "CassockA_VIT", enchants: [null, a87, a87, a88] },
  { name: "CassockA_DEX", enchants: [null, a87, a87, a88] },
  { name: "CassockA_INT", enchants: [null, a87, a87, a88] },
  { name: "CassockA_LUK", enchants: [null, a87, a87, a88] },
  { name: "Shine_Ring_R", enchants: [null, null, a89, a90] },
  { name: "Shine_Necklace_R", enchants: [null, null, a89, a90] },
  { name: "Shine_Ring_A", enchants: [null, null, a89, a90] },
  { name: "Shine_Necklace_A", enchants: [null, null, a89, a90] },
  { name: "Shine_Ring_E", enchants: [null, null, a89, a90] },
  { name: "Shine_Necklace_E", enchants: [null, null, a89, a90] },
  { name: "Shine_Ring_Z", enchants: [null, null, a89, a90] },
  { name: "Shine_Necklace_Z", enchants: [null, null, a89, a90] },
  { name: "Shine_Ring_S", enchants: [null, null, a89, a90] },
  { name: "Shine_Necklace_S", enchants: [null, null, a89, a90] },
  { name: "Shine_Ring_AQ", enchants: [null, null, a89, a90] },
  { name: "Shine_Necklace_AQ", enchants: [null, null, a89, a90] },
  { name: "Apollo_Armor_TH", enchants: [null, a91, a91, a91] },
  { name: "Jupiter_Armor_TH", enchants: [null, a91, a91, a91] },
  { name: "Mars_Armor_TH", enchants: [null, a91, a91, a91] },
  { name: "Ceres_Armor_TH", enchants: [null, a91, a91, a91] },
  { name: "Vinus_Armor_TH", enchants: [null, a91, a91, a91] },
  { name: "Vulcan_Armor_TH", enchants: [null, a91, a91, a91] },
  { name: "Neptune_Armor_TH", enchants: [null, a91, a91, a91] },
  { name: "Neptune_ArmorDoram_TH", enchants: [null, a91, a91, a91] },
  { name: "Biolab_Cape(Melee)", enchants: [null, a92, a93, a93] },
  { name: "Biolab_Cape(Magic)", enchants: [null, a92, a93, a93] },
  { name: "Biolab_Cape(Range)", enchants: [null, a92, a93, a93] },
  { name: "aegis_490583", enchants: [null, null, a94, a95] },
  { name: "aegis_490584", enchants: [null, null, a96, a95] },
  { name: "Abyss_Dress", enchants: [null, a97, a97, a97] },
  { name: "Neutral_Dress", enchants: [null, a97, a97, a97] },
  { name: "Gabriel_Dress", enchants: [null, a97, a97, a97] },
  { name: "Ice_Flame_Dress", enchants: [null, a97, a97, a97] },
  { name: "Red_Serpent_Dress", enchants: [null, a97, a97, a97] },
  { name: "Mask_of_Sin_Fate", enchants: [null, null, null, a98] },
  { name: "Poenetentia_D_Crown_TH", enchants: [null, a99, a100, a100] },
  { name: "Poenetentia_P_Crown_TH", enchants: [null, a99, a100, a100] },
  { name: "Poenetentia_V_Crown_TH", enchants: [null, a99, a100, a100] },
  { name: "Poenetentia_H_Crown_TH", enchants: [null, a99, a100, a100] },
  { name: "Poenetentia_S_Crown_TH", enchants: [null, a99, a100, a100] },
  { name: "Poenetentia_B_Crown_TH", enchants: [null, a99, a100, a100] },
  { name: "Poenetentia_M_Crown_TH", enchants: [null, a99, a100, a100] },
  { name: "Poenetentia_A_Crown_TH", enchants: [null, a99, a100, a100] },
  { name: "Poenetentia_I_Crown_TH", enchants: [null, a99, a100, a100] },
  { name: "Star_Armor_Of_Pow", enchants: [null, a101, a102, a103] },
  { name: "Star_Armor_Of_Sta", enchants: [null, a101, a102, a103] },
  { name: "Star_Suit_Of_Con", enchants: [null, a101, a102, a103] },
  { name: "Star_Suit_Of_Crt", enchants: [null, a101, a102, a103] },
  { name: "Star_Robe_Of_Spl", enchants: [null, a101, a102, a103] },
  { name: "Star_Robe_Of_Wis", enchants: [null, a101, a102, a103] },
  { name: "Temporal_Armor_TW_LT", enchants: [null, a101, a102, a104] },
  { name: "Astraea_Armor_LT", enchants: [null, a101, a102, a104] },
  { name: "Thanos_Helm1_LT", enchants: [null, null, a105, a106] },
  { name: "Thanos_Helm2_LT", enchants: [null, null, a105, a106] },
  { name: "Thanos_Helm3_LT", enchants: [null, null, a105, a106] },
  { name: "Thanos_Helm4_LT", enchants: [null, null, a105, a106] },
  { name: "Thanos_Boots1", enchants: [null, null, a107, a108] },
  { name: "Thanos_Boots2", enchants: [null, null, a107, a108] },
  { name: "Thanos_Boots3", enchants: [null, null, a107, a108] },
  { name: "Thanos_Boots4", enchants: [null, null, a107, a108] },
  { name: "Signet_Of_Pow_Star", enchants: [null, a109, a110, a110] },
  { name: "Signet_Of_Sta_Star", enchants: [null, a109, a110, a110] },
  { name: "Signet_Of_Con_Star", enchants: [null, a109, a110, a110] },
  { name: "Signet_Of_Crt_Star", enchants: [null, a109, a110, a110] },
  { name: "Signet_Of_Spl_Star", enchants: [null, a109, a110, a110] },
  { name: "Signet_Of_Wis_Star", enchants: [null, a109, a110, a110] },
  { name: "Nebula_Nec_LT_TH", enchants: [null, null, a110, a110] },
  { name: "Signet_Of_Spring", enchants: [null, null, a111, a112] },
  { name: "Signet_Of_Summer", enchants: [null, null, a111, a112] },
  { name: "Signet_Of_Autumn", enchants: [null, null, a111, a112] },
  { name: "Signet_Of_Winter", enchants: [null, null, a111, a112] },
  { name: "Circul_Of_Life_Spring", enchants: [null, a113, a114, a115] },
  { name: "Circul_Of_Life_Summer", enchants: [null, a116, a114, a115] },
  { name: "Circul_Of_Life_Autumn", enchants: [null, a117, a118, a119] },
  { name: "Circul_Of_Life_Winter", enchants: [null, a120, a114, a115] },
  { name: "Season_Hood_Spring", enchants: [null, a121, a122, a123] },
  { name: "Season_Hood_Summer", enchants: [null, a124, a122, a123] },
  { name: "Season_Hood_Autumn", enchants: [null, a125, a126, a127] },
  { name: "Season_Hood_Winter", enchants: [null, a128, a122, a123] },
  { name: "Gray_W_Suits", enchants: [null, a129, a130, a131] },
  { name: "Gray_W_Robe", enchants: [null, a129, a130, a131] },
  { name: "Gray_W_Muffler", enchants: [null, a132, a133, a134] },
  { name: "Gray_W_Manteau", enchants: [null, a132, a133, a134] },
  { name: "Gray_W_Boots", enchants: [null, a135, a136, a137] },
  { name: "Gray_W_Shoes", enchants: [null, a135, a136, a137] },
  { name: "Gray_W_Pendant", enchants: [null, a138, a139, a134] },
  { name: "Gray_W_Ring", enchants: [null, a138, a139, a134] },
  { name: "Gray_W_Earing", enchants: [null, a138, a139, a134] },
  { name: "Gray_W_Necklace", enchants: [null, a138, a139, a134] },
  { name: "GreyW_S_Ring_TH", enchants: [null, a140, a140, a141] },
  { name: "Officer_Cap_LT", enchants: [null, null, null, a142] },
  { name: "Hero_Boots_LT", enchants: [null, a143, a144, a145] },
  { name: "Hero_Insignia", enchants: [null, a146, a144, a145] },
  { name: "Hero_Token_AG", enchants: [null, a146, a144, a145] },
  { name: "Hero_Token_WH", enchants: [null, a146, a144, a145] },
  { name: "Hero_Token_IG", enchants: [null, a146, a144, a145] },
  { name: "Hero_Token_CD", enchants: [null, a146, a144, a145] },
  { name: "Hero_Token_SHC", enchants: [null, a146, a144, a145] },
  { name: "Hero_Token_ABC", enchants: [null, a146, a144, a145] },
  { name: "Hero_Token_DK", enchants: [null, a146, a144, a145] },
  { name: "Hero_Token_BO", enchants: [null, a146, a144, a145] },
  { name: "Hero_Token_EM", enchants: [null, a146, a144, a145] },
  { name: "Hero_Token_TR", enchants: [null, a146, a144, a145] },
  { name: "Hero_Token_MT", enchants: [null, a146, a144, a145] },
  { name: "Hero_Token_IQ", enchants: [null, a146, a144, a145] },
  { name: "Hero_Token_SS", enchants: [null, a146, a144, a145] },
  { name: "Hero_Token_NW", enchants: [null, a146, a144, a145] },
  { name: "Hero_Token_SOA", enchants: [null, a146, a144, a145] },
  { name: "Hero_Token_SKE", enchants: [null, a146, a144, a145] },
  { name: "Hero_Token_SH", enchants: [null, a146, a144, a145] },
  { name: "Hero_Token_HN", enchants: [null, a146, a144, a145] },
  { name: "Heroic_Hairband_AG_LT", enchants: [null, null, a147, a148] },
  { name: "Heroic_Hairband_DK_LT", enchants: [null, null, a147, a148] },
  { name: "Heroic_Hairband_SKE_LT", enchants: [null, null, a147, a148] },
  { name: "Heroic_Hairband_MT_LT", enchants: [null, null, a147, a148] },
  { name: "Heroic_Hairband_BO_LT", enchants: [null, null, a147, a148] },
  { name: "Barmund_Flame_Armor", enchants: [null, null, a149, a103] },
  { name: "Barmund_Plain_Armor", enchants: [null, null, a149, a103] },
  { name: "Barmund_Death_Armor", enchants: [null, null, a149, a103] },
  { name: "Barmund_Ice_Armor", enchants: [null, null, a149, a103] },
  { name: "Barmund_Plain_Boots", enchants: [null, null, a149, a103] },
  { name: "Barmund_Flame_Boots", enchants: [null, null, a149, a103] },
  { name: "Barmund_Death_Boots", enchants: [null, null, a149, a103] },
  { name: "Barmund_Ice_Boots", enchants: [null, null, a149, a103] },
  { name: "Barmund_Plain_Hood", enchants: [null, null, a149, a103] },
  { name: "Barmund_Flame_Hood", enchants: [null, null, a149, a103] },
  { name: "Barmund_Death_Hood", enchants: [null, null, a149, a103] },
  { name: "Barmund_Ice_Hood", enchants: [null, null, a149, a103] },
  { name: "Barmund_Soul_Ring", enchants: [null, null, a150, a151] },
  { name: "Barmund_Venom_Ring", enchants: [null, null, a150, a151] },
  { name: "Barmund_Temple_Ring", enchants: [null, null, a150, a151] },
  { name: "Soul_Rune_Ring", enchants: [null, a152, a150, a151] },
  { name: "Venom_Rune_Ring", enchants: [null, a152, a150, a151] },
  { name: "Temple_Rune_Ring", enchants: [null, a152, a150, a151] },
  { name: "Soul_M_Ring", enchants: [null, a152, a150, a151] },
  { name: "Venom_M_Ring", enchants: [null, a152, a150, a151] },
  { name: "Temple_M_Ring", enchants: [null, a152, a150, a151] },
  { name: "Flame_Rune_Armor", enchants: [null, a153, a149, a103] },
  { name: "Flame_Rune_Boots", enchants: [null, a153, a149, a103] },
  { name: "Flame_Rune_Hood", enchants: [null, a153, a149, a103] },
  { name: "Plain_Rune_Armor", enchants: [null, a153, a149, a103] },
  { name: "Plain_Rune_Boots", enchants: [null, a153, a149, a103] },
  { name: "Plain_Rune_Hood", enchants: [null, a153, a149, a103] },
  { name: "Ice_Rune_Armor", enchants: [null, a153, a149, a103] },
  { name: "Ice_Rune_Boots", enchants: [null, a153, a149, a103] },
  { name: "Ice_Rune_Hood", enchants: [null, a153, a149, a103] },
  { name: "Death_Rune_Armor", enchants: [null, a153, a149, a103] },
  { name: "Death_Rune_Boots", enchants: [null, a153, a149, a103] },
  { name: "Death_Rune_Hood", enchants: [null, a153, a149, a103] },
  { name: "Flame_E_R_Armor", enchants: [null, a154, a155, a156] },
  { name: "Flame_E_R_Armor2", enchants: [null, a154, a155, a156] },
  { name: "Ice_S_R_Suits", enchants: [null, a157, a158, a159] },
  { name: "Ice_S_R_Suits2", enchants: [null, a157, a158, a159] },
  { name: "Soul_P_R_Robe", enchants: [null, a160, a161, a162] },
  { name: "Soul_P_R_Robe2", enchants: [null, a160, a161, a162] },
  { name: "Corrupt_P_R_Cloth", enchants: [null, a163, a164, a165] },
  { name: "Corrupt_P_R_Cloth2", enchants: [null, a163, a164, a165] },
  { name: "Mad_Bunny_K_LT", enchants: [null, null, a166, a166] },
  { name: "Cannon_Rapier_AD", enchants: [null, null, a93, a167] },
  { name: "Kuroiro_AD", enchants: [null, null, a93, a167] },
  { name: "Boost_Lance_AD", enchants: [null, null, a93, a167] },
  { name: "Circuit_Board_AD", enchants: [null, null, a93, a167] },
  { name: "Rutilus_Stick_AD", enchants: [null, null, a93, a167] },
  { name: "ElectricFox_AD", enchants: [null, null, a93, a167] },
  { name: "Burning_Knuckle_AD", enchants: [null, null, a93, a167] },
  { name: "Saphir_Hall_AD", enchants: [null, null, a93, a167] },
  { name: "Ultio_Spes_AD", enchants: [null, null, a93, a167] },
  { name: "Beam_Claymore_AD", enchants: [null, null, a93, a167] },
  { name: "Meuchler_AD", enchants: [null, null, a93, a167] },
  { name: "Blasti_AD", enchants: [null, null, a93, a167] },
  { name: "Virtual_Bow_AD", enchants: [null, null, a93, a167] },
  { name: "MH_P89_AD", enchants: [null, null, a93, a167] },
  { name: "AC_B44_AD", enchants: [null, null, a93, a167] },
  { name: "HR_S55_AD", enchants: [null, null, a93, a167] },
  { name: "Repeat_Dagger_AD", enchants: [null, null, a93, a167] },
  { name: "Glacier_Helm_1", enchants: [null, a168, a169, a170] },
  { name: "Glacier_Helm_2", enchants: [null, a168, a169, a170] },
  { name: "Glacier_Helm_3", enchants: [null, a168, a169, a170] },
  { name: "Glacier_Helm_LT_TH", enchants: [null, a168, a169, a170] },
  { name: "Glacier_Armor", enchants: [null, a171, a172, a173] },
  { name: "Glacier_Robe", enchants: [null, a171, a172, a173] },
  { name: "Glacier_Manteau", enchants: [null, a174, a175, a176] },
  { name: "Glacier_Muffler", enchants: [null, a174, a175, a176] },
  { name: "Glacier_Shoes", enchants: [null, a177, a178, a179] },
  { name: "Glacier_Boots", enchants: [null, a177, a178, a179] },
  { name: "Glacier_Pendant", enchants: [null, a180, a181, a182] },
  { name: "Glacier_Necklace", enchants: [null, a180, a181, a182] },
  { name: "Glacier_Ring", enchants: [null, a180, a181, a183] },
  { name: "Glacier_Earring", enchants: [null, a180, a181, a183] },
  { name: "Glacier_Guard", enchants: [null, a184, a185, a186] },
  { name: "Glacier_Sword", enchants: [a187, a188, a189, a190] },
  { name: "Glacier_B_Sword", enchants: [a187, a188, a189, a190] },
  { name: "Glacier_R_Knife", enchants: [a187, a188, a189, a190] },
  { name: "Glacier_B_Knife", enchants: [a187, a188, a189, a190] },
  { name: "Glacier_Axe", enchants: [a187, a188, a189, a190] },
  { name: "Glacier_Spear", enchants: [a187, a188, a189, a190] },
  { name: "Glacier_Book", enchants: [a187, a188, a189, a190] },
  { name: "Glacier_Wand", enchants: [a187, a188, a189, a190] },
  { name: "Glacier_Foxtail", enchants: [a187, a188, a189, a190] },
  { name: "Glacier_Knuckle", enchants: [a187, a188, a189, a190] },
  { name: "Glacier_Violin", enchants: [a187, a188, a189, a190] },
  { name: "Glacier_Whip", enchants: [a187, a188, a189, a190] },
  { name: "Glacier_Mace", enchants: [a187, a188, a189, a190] },
  { name: "Glacier_M_Mace", enchants: [a187, a188, a189, a190] },
  { name: "Glacier_T_Sword", enchants: [a187, a188, a189, a190] },
  { name: "Glacier_Katar", enchants: [a187, a188, a189, a190] },
  { name: "Glacier_T_Axe", enchants: [a187, a188, a189, a190] },
  { name: "Glacier_Lance", enchants: [a187, a188, a189, a190] },
  { name: "Glacier_Staff", enchants: [a187, a188, a189, a190] },
  { name: "Glacier_Humma", enchants: [a187, a188, a189, a190] },
  { name: "Glacier_Bow", enchants: [a187, a188, a189, a190] },
  { name: "Glacier_Revolver", enchants: [a187, a188, a189, a190] },
  { name: "Glacier_Rifle", enchants: [a187, a188, a189, a190] },
  { name: "Glacier_Shotgun", enchants: [a187, a188, a189, a190] },
  { name: "Glacier_Gatling", enchants: [a187, a188, a189, a190] },
  { name: "Glacier_Launcher", enchants: [a187, a188, a189, a190] },
  { name: "Glacier_N_Knife", enchants: [a187, a188, a189, a190] },
  { name: "Glacier_N_Axe", enchants: [a187, a188, a189, a190] },
  { name: "D_Glacier_Armor", enchants: [null, a191, a192, a193] },
  { name: "D_Glacier_Robe", enchants: [null, a191, a192, a193] },
  { name: "D_Glacier_Manteau", enchants: [null, a194, a195, a196] },
  { name: "D_Glacier_Muffler", enchants: [null, a194, a195, a196] },
  { name: "D_Glacier_Boots", enchants: [null, a197, a198, a199] },
  { name: "D_Glacier_Shoes", enchants: [null, a197, a198, a199] },
  { name: "D_Glacier_Sword", enchants: [null, a200, a201, a202] },
  { name: "D_Glacier_B_Sword", enchants: [null, a200, a201, a202] },
  { name: "D_Glacier_R_Knife", enchants: [null, a200, a201, a202] },
  { name: "D_Glacier_B_Knife", enchants: [null, a200, a201, a202] },
  { name: "D_Glacier_Axe", enchants: [null, a200, a201, a202] },
  { name: "D_Glacier_Spear", enchants: [null, a200, a201, a202] },
  { name: "D_Glacier_Book", enchants: [null, a200, a201, a202] },
  { name: "D_Glacier_Wand", enchants: [null, a200, a201, a202] },
  { name: "D_Glacier_Foxtail", enchants: [null, a200, a201, a202] },
  { name: "D_Glacier_Knuckle", enchants: [null, a200, a201, a202] },
  { name: "D_Glacier_Violin", enchants: [null, a200, a201, a202] },
  { name: "D_Glacier_Whip", enchants: [null, a200, a201, a202] },
  { name: "D_Glacier_Mace", enchants: [null, a200, a201, a202] },
  { name: "D_Glacier_M_Mace", enchants: [null, a200, a201, a202] },
  { name: "D_Glacier_T_Sword", enchants: [null, a200, a201, a202] },
  { name: "D_Glacier_Katar", enchants: [null, a200, a201, a202] },
  { name: "D_Glacier_T_Axe", enchants: [null, a200, a201, a202] },
  { name: "D_Glacier_Lance", enchants: [null, a200, a201, a202] },
  { name: "D_Glacier_Staff", enchants: [null, a200, a201, a202] },
  { name: "D_Glacier_Humma", enchants: [null, a200, a201, a202] },
  { name: "D_Glacier_Bow", enchants: [null, a200, a201, a202] },
  { name: "D_Glacier_Revolver", enchants: [null, a200, a201, a202] },
  { name: "D_Glacier_Rifle", enchants: [null, a200, a201, a202] },
  { name: "D_Glacier_Shotgun", enchants: [null, a200, a201, a202] },
  { name: "D_Glacier_Gatling", enchants: [null, a200, a201, a202] },
  { name: "D_Glacier_Launcher", enchants: [null, a200, a201, a202] },
  { name: "D_Glacier_N_Knife", enchants: [null, a200, a201, a202] },
  { name: "D_Glacier_N_Axe", enchants: [null, a200, a201, a202] },
  { name: "Viva_Adul_Hat_WL1", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_WL2", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_SR1", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_SR2", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_AB1", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_AB2", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_SC1", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_SC2", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_RA1", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_RA2", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_LG1", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_LG2", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_GC1", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_GC2", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_SO1", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_SO2", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_RK1", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_RK2", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_WM1", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_WM2", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_NC1", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_NC2", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_GN1", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_GN2", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_KO1", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_KO2", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_RL1", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_RL2", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_SP1", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_SP2", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_SJ1", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_SJ2", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_SU1", enchants: [null, null, a203, a204] },
  { name: "Viva_Adul_Hat_SU2", enchants: [null, null, a203, a204] },
  { name: "Snowflower_Armor", enchants: [null, a205, a206, a207] },
  { name: "Snowflower_Robe", enchants: [null, a205, a206, a207] },
  { name: "Snowflower_Boots", enchants: [null, a208, a209, a210] },
  { name: "Snowflower_Shoes", enchants: [null, a208, a209, a210] },
  { name: "Snowflower_Manteau", enchants: [null, a211, a212, a213] },
  { name: "Snowflower_Muffler", enchants: [null, a211, a212, a213] },
  { name: "Snowflower_Pendant", enchants: [null, a214, a215, a216] },
  { name: "Snowflower_Necklace", enchants: [null, a214, a215, a216] },
  { name: "Snowflower_Ring", enchants: [null, a214, a215, a217] },
  { name: "Snowflower_Earring", enchants: [null, a214, a215, a217] },
  { name: "Solid_Claymore", enchants: [null, null, a218, a219] },
  { name: "Solid_Edge", enchants: [null, null, a218, a219] },
  { name: "Solid_Dagger", enchants: [null, null, a218, a219] },
  { name: "Solid_Spear", enchants: [null, null, a218, a219] },
  { name: "Solid_Manual", enchants: [null, null, a218, a219] },
  { name: "Solid_Wand", enchants: [null, null, a218, a219] },
  { name: "Solid_Rod", enchants: [null, null, a218, a219] },
  { name: "Solid_Staff", enchants: [null, null, a218, a219] },
  { name: "Solid_Whinger", enchants: [null, null, a218, a219] },
  { name: "Precision_Fist", enchants: [null, null, a218, a219] },
  { name: "Precision_Lute", enchants: [null, null, a218, a219] },
  { name: "Precision_Whip", enchants: [null, null, a218, a219] },
  { name: "Precision_Fuuma", enchants: [null, null, a218, a219] },
  { name: "Precision_Bow", enchants: [null, null, a218, a219] },
  { name: "Precision_Pistol", enchants: [null, null, a218, a219] },
  { name: "Precision_Rifle", enchants: [null, null, a218, a219] },
  { name: "Precision_Shotgun", enchants: [null, null, a218, a219] },
  { name: "Precision_Gatling", enchants: [null, null, a218, a219] },
  { name: "Precision_Grenade", enchants: [null, null, a218, a219] },
  { name: "Wicked_Nymph_Card", enchants: [null, null, a218, a219] },
  { name: "Wicked_Blade", enchants: [null, null, a218, a219] },
  { name: "Wicked_Dagger", enchants: [null, null, a218, a219] },
  { name: "Wicked_Edge", enchants: [null, null, a218, a219] },
  { name: "Wicked_Book", enchants: [null, null, a218, a219] },
  { name: "Wicked_Plant", enchants: [null, null, a218, a219] },
  { name: "Wicked_Cross", enchants: [null, null, a218, a219] },
  { name: "Wicked_Katar", enchants: [null, null, a218, a219] },
  { name: "Wicked_Axe", enchants: [null, null, a218, a219] },
  { name: "Fourth_1h_Nindo", enchants: [null, null, a218, a219] },
  { name: "Fourth_1h_Edge", enchants: [null, null, a218, a219] },
  { name: "Fourth_1h_Spear", enchants: [null, null, a218, a219] },
  { name: "Fourth_1h_Book", enchants: [null, null, a218, a219] },
  { name: "Fourth_1h_Rod", enchants: [null, null, a218, a219] },
  { name: "Fourth_1h_Wand", enchants: [null, null, a218, a219] },
  { name: "Fourth_Bh_Sword", enchants: [null, null, a218, a219] },
  { name: "Fourth_Bh_Staff", enchants: [null, null, a218, a219] },
  { name: "Fourth_1h_Sword", enchants: [null, null, a218, a219] },
  { name: "Fourth_1h_Dagger", enchants: [null, null, a218, a219] },
  { name: "Fourth_1h_Nindo2", enchants: [null, null, a218, a219] },
  { name: "Fourth_1h_Manual", enchants: [null, null, a218, a219] },
  { name: "Fourth_1h_Plant", enchants: [null, null, a218, a219] },
  { name: "Fourth_1h_Mace", enchants: [null, null, a218, a219] },
  { name: "Fourth_Bh_Katar", enchants: [null, null, a218, a219] },
  { name: "Fourth_Bh_Axe", enchants: [null, null, a218, a219] },
  { name: "Fourth_1h_Knuckle", enchants: [null, null, a218, a219] },
  { name: "Fourth_Bh_Lute", enchants: [null, null, a218, a219] },
  { name: "Fourth_1h_Whip", enchants: [null, null, a218, a219] },
  { name: "Fourth_Bh_Fuuma", enchants: [null, null, a218, a219] },
  { name: "Fourth_Bh_Bow", enchants: [null, null, a218, a219] },
  { name: "Fourth_Revolver", enchants: [null, null, a218, a219] },
  { name: "Fourth_Rifle", enchants: [null, null, a218, a219] },
  { name: "Fourth_Shotgun", enchants: [null, null, a218, a219] },
  { name: "Fourth_Gatling", enchants: [null, null, a218, a219] },
  { name: "Fourth_Grenade", enchants: [null, null, a218, a219] },
  { name: "Unknown_Watch_SHC", enchants: [null, a220, a221, a221] },
  { name: "Unknown_Watch_HN", enchants: [null, a220, a221, a221] },
  { name: "Unknown_Watch_AC", enchants: [null, a220, a221, a221] },
  { name: "Unknown_Watch_SH", enchants: [null, a220, a221, a221] },
  { name: "Unknown_Watch_TT", enchants: [null, a220, a221, a221] },
  { name: "Unknown_Watch_HN2", enchants: [null, a220, a221, a221] },
  { name: "Unknown_Watch_AM", enchants: [null, a220, a221, a221] },
  { name: "Unknown_Watch_EM", enchants: [null, a220, a221, a221] },
  { name: "GoodnEvil_Circlet_DK", enchants: [null, null, a222, a223] },
  { name: "GoodnEvil_Circlet_IG", enchants: [null, null, a222, a223] },
  { name: "GoodnEvil_Circlet_AG", enchants: [null, null, a222, a223] },
  { name: "GoodnEvil_Circlet_EM", enchants: [null, null, a222, a223] },
  { name: "GoodnEvil_Circlet_CD", enchants: [null, null, a222, a223] },
  { name: "GoodnEvil_Circlet_IQ", enchants: [null, null, a222, a223] },
  { name: "GoodnEvil_Circlet_MT", enchants: [null, null, a222, a223] },
  { name: "GoodnEvil_Circlet_BO", enchants: [null, null, a222, a223] },
  { name: "GoodnEvil_Circlet_SHC", enchants: [null, null, a222, a223] },
  { name: "GoodnEvil_Circlet_ABC", enchants: [null, null, a222, a223] },
  { name: "GoodnEvil_Circlet_WH", enchants: [null, null, a222, a223] },
  { name: "GoodnEvil_Circlet_TR", enchants: [null, null, a222, a223] },
  { name: "GoodnEvil_Circlet_SS", enchants: [null, null, a222, a223] },
  { name: "GoodnEvil_Circlet_SKE", enchants: [null, null, a222, a223] },
  { name: "GoodnEvil_Circlet_SOA", enchants: [null, null, a222, a223] },
  { name: "GoodnEvil_Circlet_HN", enchants: [null, null, a222, a223] },
  { name: "GoodnEvil_Circlet_SH", enchants: [null, null, a222, a223] },
  { name: "GoodnEvil_Circlet_NW", enchants: [null, null, a222, a223] },
  { name: "GoodnEvil_Circlet_NW2", enchants: [null, null, a222, a223] },
  { name: "GoodnEvil_Circlet_NW3", enchants: [null, null, a222, a223] },
  { name: "GoodnEvil_Circlet_NW4", enchants: [null, null, a222, a223] },
  { name: "GoodnEvil_Circlet_NW5", enchants: [null, null, a222, a223] },
  { name: "Destruction_Axe", enchants: [null, null, a224, a93] },
  { name: "Devil_Cursed_Sword", enchants: [null, null, a224, a93] },
  { name: "Blood_Rapier", enchants: [null, null, a224, a93] },
  { name: "Devil_Guardian_Sword", enchants: [null, null, a224, a93] },
  { name: "Underworld_Knife", enchants: [null, null, a224, a93] },
  { name: "Sealed_Bible", enchants: [null, null, a224, a93] },
  { name: "Darkness_Tablet", enchants: [null, null, a224, a93] },
  { name: "Doom_Bible", enchants: [null, null, a224, a93] },
  { name: "Soul_Harvest", enchants: [null, null, a224, a93] },
  { name: "Darkness_Foxtail_Model", enchants: [null, null, a224, a93] },
  { name: "Demonic_Claw", enchants: [null, null, a224, a93] },
  { name: "Crime_Violine", enchants: [null, null, a224, a93] },
  { name: "Crime_Whip", enchants: [null, null, a224, a93] },
  { name: "Execution_Great_Sword", enchants: [null, null, a224, a93] },
  { name: "The_Reaper", enchants: [null, null, a224, a93] },
  { name: "Devil_Wing_Staff", enchants: [null, null, a224, a93] },
  { name: "Devil_Claw", enchants: [null, null, a224, a93] },
  { name: "Dark_Angel_Ray_Bow", enchants: [null, null, a224, a93] },
  { name: "Devils_Bullet", enchants: [null, null, a224, a93] },
  { name: "Screaming_Rifle", enchants: [null, null, a224, a93] },
  { name: "Outlaw_Cursed_Shotgun", enchants: [null, null, a224, a93] },
  { name: "RG_5649", enchants: [null, null, a224, a93] },
  { name: "Devil_L_Launcher", enchants: [null, null, a224, a93] },
  { name: "Guardian_Saber", enchants: [null, null, a224, a93] },
  { name: "Victory_Sword", enchants: [null, null, a224, a93] },
  { name: "Holy_Light_Dagger", enchants: [null, null, a224, a93] },
  { name: "Holy_Raise_Spear", enchants: [null, null, a224, a93] },
  { name: "Orign_Of_Life", enchants: [null, null, a224, a93] },
  { name: "Blessed_Bible", enchants: [null, null, a224, a93] },
  { name: "Saint_Bringer", enchants: [null, null, a224, a93] },
  { name: "Soul_Liberator", enchants: [null, null, a224, a93] },
  { name: "Lightforce_Foxtail_Wand", enchants: [null, null, a224, a93] },
  { name: "Light_Power_Harp", enchants: [null, null, a224, a93] },
  { name: "Light_Power_Spark", enchants: [null, null, a224, a93] },
  { name: "Punish_Hall", enchants: [null, null, a224, a93] },
  { name: "Shining_Light_Katar", enchants: [null, null, a224, a93] },
  { name: "Divine_Buster", enchants: [null, null, a224, a93] },
  { name: "Luppiter_Spear", enchants: [null, null, a224, a93] },
  { name: "Destiny_Staff", enchants: [null, null, a224, a93] },
  { name: "Humma_Brilliance", enchants: [null, null, a224, a93] },
  { name: "Angel_Wing_Bow", enchants: [null, null, a224, a93] },
  { name: "Devil_Hunter", enchants: [null, null, a224, a93] },
  { name: "Last_Dawn", enchants: [null, null, a224, a93] },
  { name: "Road_Of_Glory", enchants: [null, null, a224, a93] },
  { name: "Lighting_Splatter", enchants: [null, null, a224, a93] },
  { name: "Justice_Bomber", enchants: [null, null, a224, a93] },
  { name: "FateSin_Boots_CD", enchants: [null, null, a225, a226] },
  { name: "FateSin_Boots_IQ", enchants: [null, null, a227, a226] },
  { name: "FateSin_Boots_SOA", enchants: [null, null, a228, a226] },
  { name: "FateSin_Boots_BO", enchants: [null, null, a229, a226] },
  { name: "FateSin_Boots_DK", enchants: [null, null, a230, a226] },
  { name: "FateSin_Boots_SH", enchants: [null, null, a231, a226] },
  { name: "FateSin_Boots_EM", enchants: [null, null, a232, a226] },
  { name: "FateSin_Boots_WH", enchants: [null, null, a233, a226] },
  { name: "FateSin_Boots_SKE", enchants: [null, null, a234, a226] },
  { name: "FateSin_Boots_MT", enchants: [null, null, a235, a226] },
  { name: "FateSin_Boots_SHC", enchants: [null, null, a236, a226] },
  { name: "FateSin_Boots_SS", enchants: [null, null, a237, a226] },
  { name: "FateSin_Boots_ABC", enchants: [null, null, a238, a226] },
  { name: "FateSin_Boots_TR", enchants: [null, null, a239, a226] },
  { name: "FateSin_Boots_HN", enchants: [null, null, a240, a226] },
  { name: "FateSin_Boots_IG", enchants: [null, null, a241, a226] },
  { name: "FateSin_Boots_AG", enchants: [null, null, a242, a226] },
  { name: "FateSin_Boots_NW", enchants: [null, null, a243, a226] },
  { name: "Dolor_HatK_LT", enchants: [null, null, a244, a245] },
  { name: "Red_Force_Pendant_LT", enchants: [null, null, a246, a247] },
  { name: "Blue_Mental_Pendant_LT", enchants: [null, null, a246, a247] },
  { name: "Mocadas_G_Sword", enchants: [null, null, a248, a249] },
  { name: "Mocadas_C_Sword", enchants: [null, null, a248, a249] },
  { name: "Mocadas_Knife", enchants: [null, null, a248, a249] },
  { name: "Mocadas_Axe", enchants: [null, null, a248, a249] },
  { name: "Mocadas_Spellbooks", enchants: [null, null, a248, a249] },
  { name: "Mocadas_Book", enchants: [null, null, a248, a249] },
  { name: "Mocadas_Rod", enchants: [null, null, a248, a249] },
  { name: "Mocadas_Foxtail", enchants: [null, null, a248, a249] },
  { name: "Mocadas_Wand", enchants: [null, null, a248, a249] },
  { name: "Mocadas_Knuckle", enchants: [null, null, a248, a249] },
  { name: "Mocadas_Instrument", enchants: [null, null, a248, a249] },
  { name: "Mocadas_Whip", enchants: [null, null, a248, a249] },
  { name: "Mocadas_Judgement", enchants: [null, null, a248, a249] },
  { name: "Mocadas_Hall", enchants: [null, null, a248, a249] },
  { name: "Mocadas_Katar", enchants: [null, null, a248, a249] },
  { name: "Mocadas_Spear", enchants: [null, null, a248, a249] },
  { name: "Mocadas_Stem", enchants: [null, null, a248, a249] },
  { name: "Mocadas_Bow", enchants: [null, null, a248, a249] },
  { name: "Mocadas_Rifle", enchants: [null, null, a248, a249] },
  { name: "Mocadas_Shotgun", enchants: [null, null, a248, a249] },
  { name: "Mocadas_Gatling", enchants: [null, null, a248, a249] },
  { name: "Mocadas_Launcher", enchants: [null, null, a248, a249] },
  { name: "Mocadas_Garz", enchants: [null, null, a248, a249] },
  { name: "F_Ein_1HDAGGER", enchants: [null, null, a250, a224] },
  { name: "F_Ein_1HMAGGER", enchants: [null, null, a250, a224] },
  { name: "F_Ein_1HSWORD", enchants: [null, null, a250, a224] },
  { name: "F_Ein_1H_Foxtail", enchants: [null, null, a250, a224] },
  { name: "F_Ein_1HSPEAR", enchants: [null, null, a250, a224] },
  { name: "F_Ein_BHSWORD", enchants: [null, null, a250, a224] },
  { name: "F_Ein_1HHAMMER", enchants: [null, null, a250, a224] },
  { name: "F_Ein_BHAXE", enchants: [null, null, a250, a224] },
  { name: "F_Ein_1HKNUCK", enchants: [null, null, a250, a224] },
  { name: "F_Ein_1HBOOK", enchants: [null, null, a250, a224] },
  { name: "F_Ein_1HWAND", enchants: [null, null, a250, a224] },
  { name: "F_Ein_BHSTAFF", enchants: [null, null, a250, a224] },
  { name: "F_Ein_BHHuuma", enchants: [null, null, a250, a224] },
  { name: "F_Ein_BHBOW", enchants: [null, null, a250, a224] },
  { name: "F_Ein_BHKATAR", enchants: [null, null, a250, a224] },
  { name: "F_Ein_1HGUN", enchants: [null, null, a250, a224] },
  { name: "F_Ein_1HWHIP", enchants: [null, null, a250, a224] },
  { name: "F_Ein_1HLUTE", enchants: [null, null, a250, a224] },
  { name: "F_Ein_AXE", enchants: [null, null, a250, a224] },
  { name: "Time_DM_R_Crown_DK", enchants: [null, a251, a252, a253] },
  { name: "Time_DM_R_Crown_IG", enchants: [null, a251, a252, a253] },
  { name: "Time_DM_R_Crown_MT", enchants: [null, a251, a252, a253] },
  { name: "Time_DM_R_Crown_BO", enchants: [null, a251, a252, a253] },
  { name: "Time_DM_R_Crown_SHC", enchants: [null, a251, a252, a253] },
  { name: "Time_DM_R_Crown_ABC", enchants: [null, a251, a252, a253] },
  { name: "Time_DM_R_Crown_AG", enchants: [null, a251, a252, a253] },
  { name: "Time_DM_R_Crown_EM", enchants: [null, a251, a252, a253] },
  { name: "Time_DM_R_Crown_CD", enchants: [null, a251, a252, a253] },
  { name: "Time_DM_R_Crown_IQ", enchants: [null, a251, a252, a253] },
  { name: "Time_DM_R_Crown_WH", enchants: [null, a251, a252, a253] },
  { name: "Time_DM_R_Crown_TR", enchants: [null, a251, a252, a253] },
  { name: "Time_DM_R_Crown_SS", enchants: [null, a251, a252, a253] },
  { name: "Time_DM_R_Crown_NW", enchants: [null, a251, a252, a253] },
  { name: "Time_DM_R_Crown_SKE", enchants: [null, a251, a252, a253] },
  { name: "Time_DM_R_Crown_SOA", enchants: [null, a251, a252, a253] },
  { name: "Time_DM_R_Crown_HN", enchants: [null, a251, a252, a253] },
  { name: "Time_DM_R_Crown_SH", enchants: [null, a251, a252, a253] },
  { name: "Time_DM_R_Crown_AT", enchants: [null, a251, a252, a253] },
  { name: "Frontier_R_Crown_DK", enchants: [null, a251, a252, a253] },
  { name: "Frontier_R_Crown_IG", enchants: [null, a251, a252, a253] },
  { name: "Frontier_R_Crown_MT", enchants: [null, a251, a252, a253] },
  { name: "Frontier_R_Crown_BO", enchants: [null, a251, a252, a253] },
  { name: "Frontier_R_Crown_SHC", enchants: [null, a251, a252, a253] },
  { name: "Frontier_R_Crown_ABC", enchants: [null, a251, a252, a253] },
  { name: "Frontier_R_Crown_AG", enchants: [null, a251, a252, a253] },
  { name: "Frontier_R_Crown_EM", enchants: [null, a251, a252, a253] },
  { name: "Frontier_R_Crown_CD", enchants: [null, a251, a252, a253] },
  { name: "Frontier_R_Crown_IQ", enchants: [null, a251, a252, a253] },
  { name: "Frontier_R_Crown_WH", enchants: [null, a251, a252, a253] },
  { name: "Frontier_R_Crown_TR", enchants: [null, a251, a252, a253] },
  { name: "Frontier_R_Crown_SS", enchants: [null, a251, a252, a253] },
  { name: "Frontier_R_Crown_NW", enchants: [null, a251, a252, a253] },
  { name: "Frontier_R_Crown_SKE", enchants: [null, a251, a252, a253] },
  { name: "Frontier_R_Crown_SOA", enchants: [null, a251, a252, a253] },
  { name: "Frontier_R_Crown_HN", enchants: [null, a251, a252, a253] },
  { name: "Frontier_R_Crown_AT", enchants: [null, a251, a252, a253] },
  { name: "Dimen_IG_Sword", enchants: [null, null, a254, a255] },
  { name: "Dimen_BO_Sword", enchants: [null, null, a254, a255] },
  { name: "Dimen_HN_Sword", enchants: [null, null, a254, a255] },
  { name: "Dimen_ABC_Knife", enchants: [null, null, a254, a255] },
  { name: "Dimen_IG_Spear", enchants: [null, null, a254, a255] },
  { name: "Dimen_EM_M_Book", enchants: [null, null, a254, a255] },
  { name: "Dimen_EM_S_Book", enchants: [null, null, a254, a255] },
  { name: "Dimen_CD_Bible", enchants: [null, null, a254, a255] },
  { name: "Dimen_SKE_M_Book", enchants: [null, null, a254, a255] },
  { name: "Dimen_SKE_S_Book", enchants: [null, null, a254, a255] },
  { name: "Dimen_CD_Rod", enchants: [null, null, a254, a255] },
  { name: "Dimen_SOA_Stick", enchants: [null, null, a254, a255] },
  { name: "Dimen_SOA_Rod", enchants: [null, null, a254, a255] },
  { name: "Dimen_HN_Rod", enchants: [null, null, a254, a255] },
  { name: "Dimen_SH_Foxtail", enchants: [null, null, a254, a255] },
  { name: "Dimen_SH_F_Model", enchants: [null, null, a254, a255] },
  { name: "Dimen_IQ_Knuckle", enchants: [null, null, a254, a255] },
  { name: "Dimen_IQ_Claw", enchants: [null, null, a254, a255] },
  { name: "Dimen_TR_Vilolin", enchants: [null, null, a254, a255] },
  { name: "Dimen_TR_Harp", enchants: [null, null, a254, a255] },
  { name: "Dimen_TR_Ribbon", enchants: [null, null, a254, a255] },
  { name: "Dimen_TR_Rope", enchants: [null, null, a254, a255] },
  { name: "Dimen_MT_Mace", enchants: [null, null, a254, a255] },
  { name: "Dimen_BO_Hall", enchants: [null, null, a254, a255] },
  { name: "Dimen_DK_T_Sword", enchants: [null, null, a254, a255] },
  { name: "Dimen_SHC_Katar", enchants: [null, null, a254, a255] },
  { name: "Dimen_SHC_Cakram", enchants: [null, null, a254, a255] },
  { name: "Dimen_MT_Axe", enchants: [null, null, a254, a255] },
  { name: "Dimen_DK_Lance", enchants: [null, null, a254, a255] },
  { name: "Dimen_AG_Staff", enchants: [null, null, a254, a255] },
  { name: "Dimen_AG_Rod", enchants: [null, null, a254, a255] },
  { name: "Dimen_SS_Humma", enchants: [null, null, a254, a255] },
  { name: "Dimen_SS_Wheel", enchants: [null, null, a254, a255] },
  { name: "Dimen_ABC_Bow", enchants: [null, null, a254, a255] },
  { name: "Dimen_WH_C_Bow", enchants: [null, null, a254, a255] },
  { name: "Dimen_WH_Bow", enchants: [null, null, a254, a255] },
  { name: "Dimen_NW_Rifle", enchants: [null, null, a254, a255] },
  { name: "Dimen_NW_Launcher", enchants: [null, null, a254, a255] },
  { name: "Dimen_AT_Knife", enchants: [null, null, a254, a255] },
  { name: "Dimen_AT_Axe", enchants: [null, null, a254, a255] },
  { name: "Dimmension_W_Key", enchants: [null, null, a256, a257] },
  { name: "Dimmension_W_Padlock", enchants: [null, null, a256, a257] },
  { name: "Dimmension_W_Keyring", enchants: [null, null, a256, a257] },
  { name: "FuriousCirclet_WH", enchants: [null, null, a258, a259] },
  { name: "FuriousCirclet_CD", enchants: [null, null, a258, a259] },
  { name: "FuriousCirclet_SKE", enchants: [null, null, a258, a259] },
  { name: "FuriousCirclet_DK", enchants: [null, null, a258, a259] },
  { name: "FuriousCirclet_ABC", enchants: [null, null, a258, a259] },
  { name: "FuriousCirclet_SH", enchants: [null, null, a258, a259] },
  { name: "FuriousCirclet_IG", enchants: [null, null, a258, a259] },
  { name: "FuriousCirclet_SHC", enchants: [null, null, a258, a259] },
  { name: "FuriousCirclet_SS", enchants: [null, null, a258, a259] },
  { name: "FuriousCirclet_MT", enchants: [null, null, a258, a259] },
  { name: "FuriousCirclet_EM", enchants: [null, null, a258, a259] },
  { name: "FuriousCirclet_SOA", enchants: [null, null, a258, a259] },
  { name: "FuriousCirclet_TR", enchants: [null, null, a258, a259] },
  { name: "FuriousCirclet_BO", enchants: [null, null, a258, a259] },
  { name: "FuriousCirclet_HN", enchants: [null, null, a258, a259] },
  { name: "FuriousCirclet_AG", enchants: [null, null, a258, a259] },
  { name: "FuriousCirclet_IQ", enchants: [null, null, a258, a259] },
  { name: "FuriousCirclet_NW", enchants: [null, null, a258, a259] },
  { name: "FuriousCirclet_AT", enchants: [null, null, a258, a259] },
  { name: "FuriousBoots", enchants: [null, null, a260, a261] },
  { name: "Lapier_Furious", enchants: [null, null, a260, a261] },
  { name: "SharpSword_Furious", enchants: [null, null, a260, a261] },
  { name: "WhiteSword_Furious", enchants: [null, null, a260, a261] },
  { name: "Demonius_Furious", enchants: [null, null, a260, a261] },
  { name: "Demonsword_Furious", enchants: [null, null, a260, a261] },
  { name: "RightShape_Furious", enchants: [null, null, a260, a261] },
  { name: "OverSpear_Furious", enchants: [null, null, a260, a261] },
  { name: "Lance_Furious", enchants: [null, null, a260, a261] },
  { name: "SaintBook_Furious", enchants: [null, null, a260, a261] },
  { name: "SunBook_Furious", enchants: [null, null, a260, a261] },
  { name: "MoonBook_Furious", enchants: [null, null, a260, a261] },
  { name: "MasterSpellBook_Furious", enchants: [null, null, a260, a261] },
  { name: "Grimoire_Furious", enchants: [null, null, a260, a261] },
  { name: "SaintWand_Furious", enchants: [null, null, a260, a261] },
  { name: "Foxtail_Furious", enchants: [null, null, a260, a261] },
  { name: "Setaria_Furious", enchants: [null, null, a260, a261] },
  { name: "Soul_Furious", enchants: [null, null, a260, a261] },
  { name: "SpiritStick_Furious", enchants: [null, null, a260, a261] },
  { name: "Stick_Furious", enchants: [null, null, a260, a261] },
  { name: "Specter_Furious", enchants: [null, null, a260, a261] },
  { name: "GaleClaw_Furious", enchants: [null, null, a260, a261] },
  { name: "Exterminate_Furious", enchants: [null, null, a260, a261] },
  { name: "MetalVilolin_Furious", enchants: [null, null, a260, a261] },
  { name: "Harp_Furious", enchants: [null, null, a260, a261] },
  { name: "MetalWhip_Furious", enchants: [null, null, a260, a261] },
  { name: "Whip_Furious", enchants: [null, null, a260, a261] },
  { name: "Hammer_Furious", enchants: [null, null, a260, a261] },
  { name: "Slayer_Furious", enchants: [null, null, a260, a261] },
  { name: "Impact_Furious", enchants: [null, null, a260, a261] },
  { name: "Humma_Furious", enchants: [null, null, a260, a261] },
  { name: "GiganticAxe_Furious", enchants: [null, null, a260, a261] },
  { name: "Trident_Furious", enchants: [null, null, a260, a261] },
  { name: "Flame_Staff_Furious", enchants: [null, null, a260, a261] },
  { name: "WheelHumma_Furious", enchants: [null, null, a260, a261] },
  { name: "StormBow_Furious", enchants: [null, null, a260, a261] },
  { name: "TornadoBow_Furious", enchants: [null, null, a260, a261] },
  { name: "Rifle_Furious", enchants: [null, null, a260, a261] },
  { name: "Gatling_Furious", enchants: [null, null, a260, a261] },
  { name: "Axe_Furious", enchants: [null, null, a260, a261] },
  { name: "Hall_Furious", enchants: [null, null, a260, a261] },
  { name: "Gaebolg_Armor", enchants: [null, a262, a263, a264] },
  { name: "Gaebolg_Robe", enchants: [null, a262, a263, a264] },
  { name: "Gaebolg_Manteau", enchants: [null, a265, a266, a267] },
  { name: "Gaebolg_Muffler", enchants: [null, a265, a266, a267] },
  { name: "Gaebolg_Boots", enchants: [null, a268, a269, a270] },
  { name: "Gaebolg_Shoes", enchants: [null, a268, a269, a270] },
  { name: "Gaebolg_Ring", enchants: [null, a271, a272, a273] },
  { name: "Gaebolg_Glove", enchants: [null, a271, a272, a273] },
  { name: "Gaebolg_Earring", enchants: [null, a271, a272, a273] },
  { name: "Gaebolg_Necklace", enchants: [null, a271, a272, a273] },
  { name: "WK_Mantle_Melee_TH", enchants: [null, a56, a57, a57] },
  { name: "WK_Mantle_Range_TH", enchants: [null, a56, a57, a57] },
  { name: "WK_Mantle_Magic_TH", enchants: [null, a56, a57, a57] },
  { name: "WK_Mantle_All_TH_LT", enchants: [null, a56, a57, a274] },
  { name: "Fallen_Angel_Wing_LT", enchants: [null, a275, a276, a277] },
  { name: "aegis_Kankrai", enchants: [null, a278, a278, a278] },
  { name: "aegis_Khon", enchants: [null, a278, a278, a278] },
  { name: "aegis_Kradat", enchants: [null, a278, a278, a278] },
  { name: "Mob_Scarf_LT", enchants: [null, a278, a278, a278] },
  { name: "Volcano_H_Ring_TH", enchants: [null, a279, a280, a281] },
  { name: "Dragon_Order_TH", enchants: [null, a282, a283, a281] },
  { name: "Foot_Stamp_TH", enchants: [null, a284, a285, a281] },
  { name: "Laser_Hero_Ring_TH", enchants: [null, a286, a287, a281] },
  { name: "Dragon_Plant_TH", enchants: [null, a288, a289, a281] },
  { name: "Katar_Of_Infinite", enchants: [null, null, a254, a255] },
  { name: "Time_Gap_SS_Dagger1", enchants: [null, null, a254, a255] },
  { name: "Time_Gap_BO_Blade", enchants: [null, null, a254, a255] },
  { name: "Time_Gap_SHC_Dagger1", enchants: [null, null, a254, a255] },
  { name: "Time_Gap_Spear_IG", enchants: [null, null, a254, a255] },
  { name: "Time_Gap_SKE_Book", enchants: [null, null, a254, a255] },
  { name: "Time_Gap_EM_S_Book", enchants: [null, null, a254, a255] },
  { name: "Time_Gap_HN_Staff", enchants: [null, null, a254, a255] },
  { name: "Time_Gap_SOA_Rod", enchants: [null, null, a254, a255] },
  { name: "Time_Gap_CD_Staff", enchants: [null, null, a254, a255] },
  { name: "Time_Gap_SH_Foxtail", enchants: [null, null, a254, a255] },
  { name: "Time_Gap_IQ_Knuckle", enchants: [null, null, a254, a255] },
  { name: "Time_Gap_TR_Vilolin", enchants: [null, null, a254, a255] },
  { name: "Time_Gap_TR_Ribbon", enchants: [null, null, a254, a255] },
  { name: "Time_Gap_MT_Axe", enchants: [null, null, a254, a255] },
  { name: "Time_Gap_DK_Spear", enchants: [null, null, a254, a255] },
  { name: "Time_Gap_Staff_AG", enchants: [null, null, a254, a255] },
  { name: "Time_Gap_WH_Bow", enchants: [null, null, a254, a255] },
  { name: "Time_Gap_Revolver_NW", enchants: [null, null, a254, a255] },
  { name: "Yorscalp_Armor", enchants: [null, a262, a263, a290] },
  { name: "Yorscalp_Robe", enchants: [null, a262, a263, a290] },
  { name: "Yorscalp_Manteau", enchants: [null, a291, a266, a267] },
  { name: "Yorscalp_Muffler", enchants: [null, a291, a266, a267] },
  { name: "Yorscalp_Boots", enchants: [null, a268, a269, a270] },
  { name: "Yorscalp_Shoes", enchants: [null, a268, a269, a270] },
  { name: "Yorscalp_Ring", enchants: [null, a271, a272, a273] },
  { name: "Yorscalp_Glove", enchants: [null, a271, a272, a273] },
  { name: "Yorscalp_Earring", enchants: [null, a271, a272, a273] },
  { name: "Yorscalp_Necklace", enchants: [null, a271, a272, a273] },
  { name: "Yorscalp_P_Circlet", enchants: [null, a292, a293, a294] },
  { name: "Yorscalp_M_Circlet", enchants: [null, a292, a293, a294] },
  { name: "Entwined_Armor", enchants: [null, a295, a296, a297] },
  { name: "Entwined_Robe", enchants: [null, a295, a296, a297] },
  { name: "Entwined_Boots", enchants: [null, a298, a299, a300] },
  { name: "Entwined_Shoes", enchants: [null, a298, a299, a300] },
  { name: "Entwined_Manteau", enchants: [null, a301, a302, a303] },
  { name: "Entwined_Muffler", enchants: [null, a301, a302, a303] },
  { name: "Dimension_B_Greave", enchants: [null, a304, a305, a306] },
  { name: "Dimension_H_Boots", enchants: [null, a304, a305, a306] },
  { name: "Dimension_S_Shoes", enchants: [null, a304, a305, a306] },
  { name: "Dimension_M_Shoes", enchants: [null, a304, a305, a306] },
  { name: "Dimension_E_Boots", enchants: [null, a304, a305, a306] },
  { name: "Royal_H_Mail_A", enchants: [null, a307, a308, a309] },
  { name: "Royal_H_Mail_B", enchants: [null, a307, a308, a309] },
  { name: "Royal_H_Manteau_A", enchants: [null, null, a310, a311] },
  { name: "Royal_H_Manteau_B", enchants: [null, null, a310, a311] },
  { name: "Royal_H_Boots_A", enchants: [null, null, a312, a313] },
  { name: "Royal_H_Boots_B", enchants: [null, null, a312, a313] },
  { name: "Angel_R_Wing_RD", enchants: [null, null, a314, a100] },
  { name: "Angel_R_Wing_WH", enchants: [null, null, a314, a100] },
  { name: "Angel_R_Wing_RD_LT", enchants: [null, null, a314, a100] },
  { name: "Angel_R_Wing_WH_LT", enchants: [null, null, a314, a100] },
  { name: "5th_Mask_Melee", enchants: [null, a315, a315, a315] },
  { name: "5th_Mask_Magic", enchants: [null, a315, a315, a315] },
  { name: "5th_Mask_Range", enchants: [null, a315, a315, a315] },
  { name: "Karasu_TenguMask_", enchants: [null, a315, a315, a315] },
  { name: "WishingTree_", enchants: [null, a315, a315, a315] },
  { name: "CherubCoronet_", enchants: [null, a315, a315, a315] },
  { name: "Clown_Smiling_", enchants: [null, a315, a315, a315] },
  { name: "Imperial_Earwing_", enchants: [null, a315, a315, a315] },
  { name: "D_Protect_Shields", enchants: [null, a315, a315, a315] },
  { name: "Ear_Of_Abyss_TH", enchants: [null, a315, a315, a315] },
  { name: "Raven_Of_Tomb_LT", enchants: [null, a315, a315, a315] },
  { name: "S_Master_Weapon", enchants: [null, null, a316, a317] },
  { name: "S_Master_Shield", enchants: [null, null, a316, a317] },
  { name: "S_DK_Armor", enchants: [null, null, a318, a316] },
  { name: "S_DK_Shoes", enchants: [null, null, a318, a316] },
  { name: "S_DK_Earring", enchants: [null, null, a318, a316] },
  { name: "S_DK_Pendant", enchants: [null, null, a318, a316] },
  { name: "S_IG_Armor", enchants: [null, null, a319, a316] },
  { name: "S_IG_Shoes", enchants: [null, null, a319, a316] },
  { name: "S_IG_Earring", enchants: [null, null, a319, a316] },
  { name: "S_IG_Pendant", enchants: [null, null, a319, a316] },
  { name: "S_SHC_Armor", enchants: [null, null, a320, a316] },
  { name: "S_SHC_Shoes", enchants: [null, null, a320, a316] },
  { name: "S_SHC_Earring", enchants: [null, null, a320, a316] },
  { name: "S_SHC_Pendant", enchants: [null, null, a320, a316] },
  { name: "S_ABC_Armor", enchants: [null, null, a321, a316] },
  { name: "S_ABC_Shoes", enchants: [null, null, a321, a316] },
  { name: "S_ABC_Earring", enchants: [null, null, a321, a316] },
  { name: "S_ABC_Pendant", enchants: [null, null, a321, a316] },
  { name: "S_CD_Armor", enchants: [null, null, a322, a316] },
  { name: "S_CD_Shoes", enchants: [null, null, a322, a316] },
  { name: "S_CD_Earring", enchants: [null, null, a322, a316] },
  { name: "S_CD_Pendant", enchants: [null, null, a322, a316] },
  { name: "S_IQ_Armor", enchants: [null, null, a323, a316] },
  { name: "S_IQ_Shoes", enchants: [null, null, a323, a316] },
  { name: "S_IQ_Earring", enchants: [null, null, a323, a316] },
  { name: "S_IQ_Pendant", enchants: [null, null, a323, a316] },
  { name: "S_MT_Armor", enchants: [null, null, a324, a316] },
  { name: "S_MT_Shoes", enchants: [null, null, a324, a316] },
  { name: "S_MT_Earring", enchants: [null, null, a324, a316] },
  { name: "S_MT_Pendant", enchants: [null, null, a324, a316] },
  { name: "S_BO_Armor", enchants: [null, null, a325, a316] },
  { name: "S_BO_Shoes", enchants: [null, null, a325, a316] },
  { name: "S_BO_Earring", enchants: [null, null, a325, a316] },
  { name: "S_BO_Pendant", enchants: [null, null, a325, a316] },
  { name: "S_WH_Armor", enchants: [null, null, a326, a316] },
  { name: "S_WH_Shoes", enchants: [null, null, a326, a316] },
  { name: "S_WH_Earring", enchants: [null, null, a326, a316] },
  { name: "S_WH_Pendant", enchants: [null, null, a326, a316] },
  { name: "S_TR_Armor", enchants: [null, null, a327, a316] },
  { name: "S_TR_Shoes", enchants: [null, null, a327, a316] },
  { name: "S_TR_Earring", enchants: [null, null, a327, a316] },
  { name: "S_TR_Pendant", enchants: [null, null, a327, a316] },
  { name: "S_AG_Armor", enchants: [null, null, a328, a316] },
  { name: "S_AG_Shoes", enchants: [null, null, a328, a316] },
  { name: "S_AG_Earring", enchants: [null, null, a328, a316] },
  { name: "S_AG_Pendant", enchants: [null, null, a328, a316] },
  { name: "S_EM_Armor", enchants: [null, null, a329, a316] },
  { name: "S_EM_Shoes", enchants: [null, null, a329, a316] },
  { name: "S_EM_Earring", enchants: [null, null, a329, a316] },
  { name: "S_EM_Pendant", enchants: [null, null, a329, a316] },
  { name: "S_NW_Armor", enchants: [null, null, a330, a316] },
  { name: "S_NW_Shoes", enchants: [null, null, a330, a316] },
  { name: "S_NW_Earring", enchants: [null, null, a330, a316] },
  { name: "S_NW_Pendant", enchants: [null, null, a330, a316] },
  { name: "S_SH_Armor", enchants: [null, null, a331, a316] },
  { name: "S_SH_Shoes", enchants: [null, null, a331, a316] },
  { name: "S_SH_Earring", enchants: [null, null, a331, a316] },
  { name: "S_SH_Pendant", enchants: [null, null, a331, a316] },
  { name: "S_SS_Armor", enchants: [null, null, a332, a316] },
  { name: "S_SS_Shoes", enchants: [null, null, a332, a316] },
  { name: "S_SS_Earring", enchants: [null, null, a332, a316] },
  { name: "S_SS_Pendant", enchants: [null, null, a332, a316] },
  { name: "S_SKE_Armor", enchants: [null, null, a333, a316] },
  { name: "S_SKE_Shoes", enchants: [null, null, a333, a316] },
  { name: "S_SKE_Earring", enchants: [null, null, a333, a316] },
  { name: "S_SKE_Pendant", enchants: [null, null, a333, a316] },
  { name: "S_SOA_Armor", enchants: [null, null, a334, a316] },
  { name: "S_SOA_Shoes", enchants: [null, null, a334, a316] },
  { name: "S_SOA_Earring", enchants: [null, null, a334, a316] },
  { name: "S_SOA_Pendant", enchants: [null, null, a334, a316] },
  { name: "S_HN_Armor", enchants: [null, null, a335, a316] },
  { name: "S_HN_Shoes", enchants: [null, null, a335, a316] },
  { name: "S_HN_Earring", enchants: [null, null, a335, a316] },
  { name: "S_HN_Pendant", enchants: [null, null, a335, a316] },
  { name: "S_AT_Armor", enchants: [null, null, a336, a316] },
  { name: "S_AT_Shoes", enchants: [null, null, a336, a316] },
  { name: "S_AT_Earring", enchants: [null, null, a336, a316] },
  { name: "S_AT_Pendant", enchants: [null, null, a336, a316] },
  { name: "S_Full_Power_Armor", enchants: [null, null, a337, a338] },
  { name: "S_Full_Power_Shoes", enchants: [null, null, a337, a338] },
  { name: "S_Full_Rate_Armor", enchants: [null, null, a337, a338] },
  { name: "S_Full_Rate_Shoes", enchants: [null, null, a337, a338] },
  { name: "S_Focusing_Pendant", enchants: [null, null, a337, a338] },
  { name: "S_Focusing_Earring", enchants: [null, null, a337, a338] },
  { name: "S_Stout_Pendant", enchants: [null, null, a337, a338] },
  { name: "S_Stout_Earring", enchants: [null, null, a337, a338] },
  { name: "S_Full_Spell_Armor", enchants: [null, null, a337, a338] },
  { name: "S_Full_Spell_Shoes", enchants: [null, null, a337, a338] },
  { name: "S_Centering_Pendant", enchants: [null, null, a337, a338] },
  { name: "S_Centering_Earring", enchants: [null, null, a337, a338] },
  { name: "S_Witty_Pendant", enchants: [null, null, a337, a338] },
  { name: "S_Witty_Earring", enchants: [null, null, a337, a338] },
  { name: "S_BP8_Melee_W", enchants: [null, a339, a340, a340] },
  { name: "S_BP8_Melee_S", enchants: [null, a339, a340, a340] },
  { name: "S_BP8_Range_W", enchants: [null, a339, a340, a340] },
  { name: "S_BP8_Range_S", enchants: [null, a339, a340, a340] },
  { name: "S_BP8_Magic_W", enchants: [null, a339, a340, a340] },
  { name: "S_BP8_Magic_S", enchants: [null, a339, a340, a340] },
  { name: "Snow_Fox_TH", enchants: [null, a341, a341, a341] },
  { name: "Snow_Fox_TH_LT", enchants: [null, a341, a341, a341] },
  { name: "Temporal_Ring_LT_TH", enchants: [null, a342, a343, a343] },
  { name: "Auto_E_WingC_TH_LT", enchants: [null, a344, a341, a345] },
  { name: "Hero_Courage_TH_LT", enchants: [null, a344, a341, a346] },
  { name: "Hero_Favor_TH_LT", enchants: [null, a344, a341, a346] },
  { name: "ABC_Dim_Ring_TH", enchants: [null, a347, a348, a221] },
  { name: "IQ_Dim_Ring_TH", enchants: [null, a349, a348, a221] },
  { name: "WH_Dim_Ring_TH", enchants: [null, a350, a348, a221] },
  { name: "CD_Dim_Ring_TH", enchants: [null, a351, a348, a221] },
  { name: "MT_Dim_Ring_TH", enchants: [null, a352, a348, a221] },
  { name: "TR_Dim_Ring_TH", enchants: [null, a353, a348, a221] },
  { name: "AG_Dim_Ring_TH", enchants: [null, a354, a348, a221] },
  { name: "SHC_Dim_Ring_TH", enchants: [null, a355, a348, a221] },
  { name: "DK_Dim_Ring_TH", enchants: [null, a356, a348, a221] },
  { name: "SS_Dim_Ring_TH", enchants: [null, a357, a348, a221] },
  { name: "IG_Dim_Ring_TH", enchants: [null, a358, a348, a221] },
  { name: "HN_Dim_Ring_TH", enchants: [null, a359, a348, a221] },
  { name: "SKE_Dim_Ring_TH", enchants: [null, a360, a348, a221] },
  { name: "EM_Dim_Ring_TH", enchants: [null, a361, a348, a221] },
  { name: "SH_Dim_Ring_TH", enchants: [null, a362, a348, a221] },
  { name: "BO_Dim_Ring_TH", enchants: [null, a363, a348, a221] },
  { name: "NW_Dim_Ring_TH", enchants: [null, a364, a348, a221] },
  { name: "SA_Dim_Ring_TH", enchants: [null, a365, a348, a221] },
  { name: "S_BP9_Melee_A", enchants: [null, a366, a340, a340] },
  { name: "S_BP9_Melee_S", enchants: [null, a366, a340, a340] },
  { name: "S_BP9_Range_A", enchants: [null, a366, a340, a340] },
  { name: "S_BP9_Range_S", enchants: [null, a366, a340, a340] },
  { name: "S_BP9_Magic_A", enchants: [null, a366, a340, a340] },
  { name: "S_BP9_Magic_S", enchants: [null, a366, a340, a340] },
  { name: "S_BP10_Melee_E", enchants: [null, a367, a340, a340] },
  { name: "S_BP10_Melee_P", enchants: [null, a367, a340, a340] },
  { name: "S_BP10_Range_E", enchants: [null, a368, a340, a340] },
  { name: "S_BP10_Range_P", enchants: [null, a368, a340, a340] },
  { name: "S_BP10_Magic_E", enchants: [null, a369, a340, a340] },
  { name: "S_BP10_Magic_P", enchants: [null, a369, a340, a340] },
  { name: "Lucky_Ring_LT", enchants: [null, a370, a370, a370] },
  { name: "SnowPromised_Ring_TH", enchants: [null, a371, a371, a372] },
  { name: "Stardust_Crown_SV", enchants: [null, null, null, a373] },
  { name: "Stardust_Crown_SC", enchants: [null, null, null, a373] },
  { name: "Stardust_Crown_VI", enchants: [null, null, null, a373] },
  { name: "Sky_Rune_Crown_ABC", enchants: [null, null, null, a373] },
  { name: "Sky_Rune_Crown_AG", enchants: [null, null, null, a373] },
  { name: "Sky_Rune_Crown_BO", enchants: [null, null, null, a373] },
  { name: "Sky_Rune_Crown_CD", enchants: [null, null, null, a373] },
  { name: "Sky_Rune_Crown_DK", enchants: [null, null, null, a373] },
  { name: "Sky_Rune_Crown_EM", enchants: [null, null, null, a373] },
  { name: "Sky_Rune_Crown_HN", enchants: [null, null, null, a373] },
  { name: "Sky_Rune_Crown_IG", enchants: [null, null, null, a373] },
  { name: "Sky_Rune_Crown_IQ", enchants: [null, null, null, a373] },
  { name: "Sky_Rune_Crown_MS", enchants: [null, null, null, a373] },
  { name: "Sky_Rune_Crown_NW", enchants: [null, null, null, a373] },
  { name: "Sky_Rune_Crown_SHC", enchants: [null, null, null, a373] },
  { name: "Sky_Rune_Crown_SS", enchants: [null, null, null, a373] },
  { name: "Sky_Rune_Crown_SKE", enchants: [null, null, null, a373] },
  { name: "Sky_Rune_Crown_SOA", enchants: [null, null, null, a373] },
  { name: "Sky_Rune_Crown_SH", enchants: [null, null, null, a373] },
  { name: "Sky_Rune_Crown_TR", enchants: [null, null, null, a373] },
  { name: "Sky_Rune_Crown_WH", enchants: [null, null, null, a373] },
  { name: "Sky_Rune_Crown_AT", enchants: [null, null, null, a373] },
  { name: "26_5_Circlet_AT", enchants: [null, null, null, a373] },
  { name: "26_6_Circlet_AG", enchants: [null, null, null, a373] },
  { name: "26_5_Circlet_MT", enchants: [null, null, null, a373] },
  { name: "26_5_Circlet_IG", enchants: [null, null, null, a373] },
  { name: "26_6_Circlet_HN", enchants: [null, null, null, a373] },
  { name: "26_6_Circlet_ABC", enchants: [null, null, null, a373] },
  { name: "26_7_Circlet_EM", enchants: [null, null, null, a373] },
  { name: "26_7_Circlet_SH", enchants: [null, null, null, a373] },
  { name: "26_7_Circlet_SKE", enchants: [null, null, null, a373] },
  { name: "26_9_Circlet_SS", enchants: [null, null, null, a373] },
  { name: "26_9_Circlet_CD", enchants: [null, null, null, a373] },
  { name: "26_9_Circlet_SHC", enchants: [null, null, null, a373] },
  { name: "26_10_Circlet_SOA", enchants: [null, null, null, a373] },
  { name: "26_10_Circlet_IQ", enchants: [null, null, null, a373] },
  { name: "26_10_Circlet_WH", enchants: [null, null, null, a373] },
  { name: "26_10_Circlet_DK", enchants: [null, null, null, a373] },
  { name: "26_11_Circlet_BO", enchants: [null, null, null, a373] },
  { name: "26_11_Circlet_TR", enchants: [null, null, null, a373] },
  { name: "26_11_Circlet_NW", enchants: [null, null, null, a373] },
  { name: "B_FlameF_Armor", enchants: [null, a374, a375, a376] },
  { name: "B_FlameF_Robe", enchants: [null, a374, a375, a376] },
  { name: "FlameF_Armor", enchants: [null, a374, a375, a376] },
  { name: "FlameF_Robe", enchants: [null, a374, a375, a376] },
  { name: "B_FlameF_Boots", enchants: [null, a377, a378, a379] },
  { name: "B_FlameF_Shoes", enchants: [null, a377, a378, a379] },
  { name: "FlameF_Boots", enchants: [null, a377, a378, a379] },
  { name: "FlameF_Shoes", enchants: [null, a377, a378, a379] },
  { name: "B_FlameF_Manteau", enchants: [null, a380, a381, a382] },
  { name: "B_FlameF_Muffler", enchants: [null, a380, a381, a382] },
  { name: "FlameF_Manteau", enchants: [null, a380, a381, a382] },
  { name: "FlameF_Muffler", enchants: [null, a380, a381, a382] },
  { name: "B_FlameF_Shield", enchants: [null, a383, a384, a385] },
  { name: "FlameF_Shield", enchants: [null, a383, a384, a385] },
  { name: "B_FlameF_Ring", enchants: [null, a386, a387, a388] },
  { name: "B_FlameF_Brooch", enchants: [null, a386, a387, a388] },
  { name: "B_FlameF_Earring", enchants: [null, a386, a387, a388] },
  { name: "B_FlameF_Necklace", enchants: [null, a386, a387, a388] },
  { name: "FlameF_Ring", enchants: [null, a386, a387, a388] },
  { name: "FlameF_Brooch", enchants: [null, a386, a387, a388] },
  { name: "FlameF_Earring", enchants: [null, a386, a387, a388] },
  { name: "FlameF_Necklace", enchants: [null, a386, a387, a388] },
  { name: "itemid_1", enchants: [null, a389, a390, a151] },
  { name: "6th_Anni_Ring_LT_TH", enchants: [null, a389, a390, a151] },
  { name: "WH_Orrivane_R_TH", enchants: [null, a391, a150, a392] },
  { name: "ABC_Orrivane_R_TH", enchants: [null, a393, a150, a392] },
  { name: "AG_Orrivane_R_TH", enchants: [null, a394, a150, a392] },
  { name: "MT_Orrivane_R_TH", enchants: [null, a395, a150, a392] },
  { name: "DK_Orrivane_R_TH", enchants: [null, a396, a150, a392] },
  { name: "IG_Orrivane_R_TH", enchants: [null, a397, a150, a392] },
  { name: "SHC_Orrivane_R_TH", enchants: [null, a398, a150, a392] },
  { name: "BO_Orrivane_R_TH", enchants: [null, a399, a150, a392] },
  { name: "SS_Orrivane_R_TH", enchants: [null, a400, a150, a392] },
  { name: "CA_Orrivane_R_TH", enchants: [null, a401, a150, a392] },
  { name: "SKE_Orrivane_R_TH", enchants: [null, a402, a150, a392] },
  { name: "HN_Orrivane_R_TH", enchants: [null, a403, a150, a392] },
  { name: "IQ_Orrivane_R_TH", enchants: [null, a404, a150, a392] },
  { name: "TR_Orrivane_R_TH", enchants: [null, a405, a150, a392] },
  { name: "SH_Orrivane_R_TH", enchants: [null, a406, a150, a392] },
  { name: "NW_Orrivane_R_TH", enchants: [null, a407, a150, a392] },
  { name: "SOA_Orrivane_R_TH", enchants: [null, a408, a150, a392] },
  { name: "EM_Orrivane_R_TH", enchants: [null, a409, a150, a392] },
  { name: "Rising_Circlet", enchants: [null, null, a410, a411] },
  { name: "Rising_Circlet2", enchants: [null, null, a410, a411] },
  { name: "AAT_Supreme_LT", enchants: [null, a314, a278, a278] },
  { name: "Temporal_Sprout_LT", enchants: [null, a314, a278, a278] },
  { name: "ABI_Manteau_GL", enchants: [null, null, a412, a413] },
  { name: "ABI_Manteau_VL", enchants: [null, null, a412, a413] },
  { name: "ABI_Manteau_GI", enchants: [null, null, a412, a413] },
  { name: "ABI_Manteau_VI", enchants: [null, null, a412, a413] },
  { name: "ABI_Manteau_SD", enchants: [null, null, a412, a413] },
  { name: "ABI_Manteau_ST", enchants: [null, null, a412, a413] },
  { name: "ABI_Manteau_JD", enchants: [null, null, a412, a413] },
  { name: "ABI_Manteau_JY", enchants: [null, null, a412, a413] },
  { name: "ABI_Manteau_FT", enchants: [null, null, a412, a413] },
  { name: "ABI_Manteau_FY", enchants: [null, null, a412, a413] },
  { name: "Moroc_Slave_TW", enchants: [null, a414, a414, a414] },
  { name: "S_Max_Armor_P", enchants: [null, null, a415, a416] },
  { name: "S_Max_Shoes_P", enchants: [null, null, a415, a416] },
  { name: "S_Max_Armor_M", enchants: [null, null, a415, a416] },
  { name: "S_Max_Shoes_M", enchants: [null, null, a415, a416] },
  { name: "BP11_Antares_Armor", enchants: [null, a101, a417, a418] },
  { name: "BP11_Sirius_Armor", enchants: [null, a101, a417, a418] },
  { name: "BP11_Vega_Armor", enchants: [null, a101, a417, a418] },
  { name: "BP11_Regulus_Armor", enchants: [null, a101, a417, a418] },
  { name: "Cheesy_Snack_In_Mouth", enchants: [null, null, null, a419] },
  { name: "FuriousRing_DK", enchants: [null, a420, a421, a392] },
  { name: "FuriousRing_DK2", enchants: [null, a420, a421, a392] },
  { name: "FuriousRing_EM2", enchants: [null, a420, a421, a392] },
  { name: "FuriousRing_ABC2", enchants: [null, a420, a421, a392] },
  { name: "FuriousRing_EM", enchants: [null, a420, a421, a392] },
  { name: "FuriousRing_EM", enchants: [null, a420, a421, a392] },
  { name: "FuriousRing_ABC", enchants: [null, a420, a421, a392] },
  { name: "FuriousRing_SHC2", enchants: [null, a420, a421, a392] },
  { name: "FuriousRing_SHC", enchants: [null, a420, a421, a392] },
  { name: "FuriousRing_AG", enchants: [null, a420, a421, a392] },
  { name: "FuriousRing_SS2", enchants: [null, a420, a421, a392] },
  { name: "FuriousRing_IQ2", enchants: [null, a420, a421, a392] },
  { name: "FuriousRing_AG2", enchants: [null, a420, a421, a392] },
  { name: "FuriousRing_SS", enchants: [null, a420, a421, a392] },
  { name: "FuriousRing_IQ", enchants: [null, a420, a421, a392] },
  { name: "FuriousRing_SKE", enchants: [null, a420, a421, a392] },
  { name: "FuriousRing_SOA", enchants: [null, a420, a421, a392] },
  { name: "FuriousRing_WH", enchants: [null, a420, a421, a392] },
  { name: "FuriousRing_SKE2", enchants: [null, a420, a421, a392] },
  { name: "FuriousRing_SOA2", enchants: [null, a420, a421, a392] },
  { name: "White_Furious_Ring_Windhawk", enchants: [null, a420, a421, a392] },
  { name: "Furious_Ring_Biolo", enchants: [null, a420, a421, a392] },
  { name: "Furious_Ring_Hyper_Novice", enchants: [null, a420, a421, a392] },
  { name: "Furious_Ring_Spirit_Handler", enchants: [null, a420, a421, a392] },
  { name: "White_Furious_Ring_Biolo", enchants: [null, a420, a421, a392] },
  { name: "White_Furious_Ring_Hyper_Novice", enchants: [null, a420, a421, a392] },
  { name: "Black_F_Pow_Armor", enchants: [null, a422, a423, a424] },
  { name: "Black_F_Agi_Suit", enchants: [null, a422, a423, a424] },
  { name: "Black_F_Vit_Armor", enchants: [null, a422, a423, a424] },
  { name: "Black_F_Cri_Suit", enchants: [null, a422, a423, a424] },
  { name: "Black_F_Spl_Robe", enchants: [null, a422, a423, a424] },
  { name: "Black_F_Wis_Robe", enchants: [null, a422, a423, a424] },
  { name: "Black_D_Pow_Ring", enchants: [null, null, a425, a426] },
  { name: "Black_D_Vit_Ring", enchants: [null, null, a425, a426] },
  { name: "Black_D_Agi_Ring", enchants: [null, null, a425, a426] },
  { name: "Black_D_Cri_Ring", enchants: [null, null, a425, a426] },
  { name: "Black_D_Spl_Ring", enchants: [null, null, a425, a426] },
  { name: "Black_D_Wis_Ring", enchants: [null, null, a425, a426] },
  { name: "Adams_Apply_LT_TH", enchants: [null, a427, a427, a427] },
  { name: "N_Avenger_Cape_TW_LT", enchants: [null, a428, a429, a430] },
  { name: "N_Spirit_Cape_TW_LT", enchants: [null, a428, a429, a430] },
  { name: "Sunglasses_", enchants: [null, a431, a432, a432] },
  { name: "LMN_Orrivane_C_DK", enchants: [null, null, a99, a433] },
  { name: "LMN_Orrivane_C_IG", enchants: [null, null, a99, a433] },
  { name: "LMN_Orrivane_C_MT", enchants: [null, null, a99, a433] },
  { name: "LMN_Orrivane_C_BO", enchants: [null, null, a99, a433] },
  { name: "LMN_Orrivane_C_SHC", enchants: [null, null, a99, a433] },
  { name: "LMN_Orrivane_C_ABC", enchants: [null, null, a99, a433] },
  { name: "LMN_Orrivane_C_CD", enchants: [null, null, a99, a433] },
  { name: "LMN_Orrivane_C_IQ", enchants: [null, null, a99, a433] },
  { name: "LMN_Orrivane_C_AG", enchants: [null, null, a99, a433] },
  { name: "LMN_Orrivane_C_EM", enchants: [null, null, a99, a433] },
  { name: "LMN_Orrivane_C_WH", enchants: [null, null, a99, a433] },
  { name: "LMN_Orrivane_C_TR", enchants: [null, null, a99, a433] },
  { name: "LMN_Orrivane_C_SKE", enchants: [null, null, a99, a433] },
  { name: "LMN_Orrivane_C_SOA", enchants: [null, null, a99, a433] },
  { name: "LMN_Orrivane_C_NW", enchants: [null, null, a99, a433] },
  { name: "LMN_Orrivane_C_SS", enchants: [null, null, a99, a433] },
  { name: "LMN_Orrivane_C_HN", enchants: [null, null, a99, a433] },
  { name: "LMN_Orrivane_C_SH", enchants: [null, null, a99, a433] },
  { name: "ROS2026_Cape_TH", enchants: [null, a314, a93, a434] },
];
