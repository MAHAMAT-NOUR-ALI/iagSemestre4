
//===================Calcul de moyenne de la matière================================//

function calculMatiereMoyenne (controle, sessionRattrapage) {
    return (controle*0.3 + sessionRattrapage*0.7).toFixed(2);
} 

//======================= function de personnalisation de message de crédit ============//

// function messageCredit (moyenneDelamatiere, credit) {
//    return (moyenneDelamatiere >= 10) ?  credit + " crédits  " + moyenneDelamatiere : 0 + " crédits  " + moyenneDelamatiere ;
// }


//=============================== Les évemenement lors du click =================//

document.querySelector('button').addEventListener ('click', function (e) {

    // référence à tous ce qui sera utilisé (élement html)

    // ======================= Module 1================//

    // Merise
    const controle_merise = document.getElementById('controle_merise').value;
    const session_de_rattrapage_merise = document.getElementById('session_de_rattrapage_merise').value;
    const merise = document.getElementById('merise');

    // Programmation Web
    const controle_programation_web = document.getElementById('controle_programation_web').value;
    const session_de_rattrapage_programation_web = document.getElementById('session_de_rattrapage_programation_web').value;
    const programmation_web = document.getElementById('programmation_web');

    const resultatmodule1 = document.getElementById('resultatmodule1');


    // ======================= Module 2================//

    // Programmation Procédural
    const controle_programation_pro = document.getElementById('controle_programation_pro').value;
    const session_de_rattrapage_programmation_pro = document.getElementById('session_de_rattrapage_programmation_pro').value;
    const programation_procedurale = document.getElementById('programation_procedurale');

    // Programmation C
    const controle_programmation_c = document.getElementById('controle_programmation_c').value;
    const session_de_rattrapage_programmation_c = document.getElementById('session_de_rattrapage_programmation_c').value;
    const programmation_c = document.getElementById('programmation_c');

    const resultatmodule2 = document.getElementById('resultatmodule2');

    // ======================= Module 3 ================//

    // teleinformatique
    const  controle_teleinformatique = document.getElementById('controle_teleinformatique').value;
    const  session_de_rattrapage_teleinformatique = document.getElementById('session_de_rattrapage_teleinformatique').value;
    const  teleinformatique = document.getElementById('teleinformatique');

    // systeme_exploitation
    const  controle_systeme_exploitation = document.getElementById('controle_systeme_exploitation').value;
    const  session_de_rattrapage_systeme_exploitation = document.getElementById('session_de_rattrapage_systeme_exploitation').value;
    const  systeme_exploitation = document.getElementById('systeme_exploitation');

    const resultatmodule3 = document.getElementById('resultatmodule3');


    // ======================= Module 4 ================//

    // Comptabilité Générale
    const  controle_compta_general = document.getElementById('controle_compta_general').value;
    const  session_de_rattrapage_compta_general = document.getElementById('session_de_rattrapage_compta_general').value;
    const  compta_general = document.getElementById('compta_general');

    // Comptabilité des sociétés
    const  controle_compta_des_societes = document.getElementById('controle_compta_des_societes').value;
    const  session_de_rattrapage_compta_des_societes = document.getElementById('session_de_rattrapage_compta_des_societes').value;
    const  compta_des_societes = document.getElementById('compta_des_societes');

    const resultatmodule4 = document.getElementById('resultatmodule4');

    // ======================= Module 5 ================//

    //Technique d'Expression 
    const  controle_technique_dexpression = document.getElementById('controle_technique_dexpression').value;
    const  session_de_rattrapage_technique_dexpression = document.getElementById('session_de_rattrapage_technique_dexpression').value;
    const  technique_dexpression = document.getElementById('technique_dexpression');


    // Analyse Financière
    const  controle_analyse_financiere = document.getElementById('controle_analyse_financiere').value;
    const  session_de_rattrapage_analyse_financiere = document.getElementById('session_de_rattrapage_analyse_financiere').value;

    const analyse_financiere = document.getElementById('analyse_financiere')


    const resultatmodule5 = document.getElementById('resultatmodule5');
        // ======================= Module 6 ================//

    //Technique d'Expression 
    const  controle_droitdutravail = document.getElementById('controle_droitdutravail').value;
    const  session_de_rattrapage_droitdutravail = document.getElementById('session_de_rattrapage_droitdutravail').value;
    const  droitdutravail = document.getElementById('droitdutravail');


    // Analyse Financière
    const  controle_anglais = document.getElementById('controle_anglais').value;
    const  session_de_rattrapage_anglais = document.getElementById('session_de_rattrapage_anglais').value;

    const anglais = document.getElementById('anglais')


    const resultatmodule6 = document.getElementById('resultatmodule6');

    //==================================================================================================//



    e.preventDefault();
    if (
        // module 5
        // controle_technique_dexpression == "" || session_de_rattrapage_technique_dexpression == "" ||
        // controle_analyse_financiere == "" || session_de_rattrapage_analyse_financiere == "" ||

        // // module 4
        // controle_compta_general == "" || session_de_rattrapage_compta_general == "" ||
        // controle_compta_des_societes == "" || session_de_rattrapage_compta_des_societes == "" ||

        // // module 3
        // controle_systeme_exploitation == "" || session_de_rattrapage_systeme_exploitation == "" ||
        // controle_teleinformatique == "" || session_de_rattrapage_teleinformatique == "" ||

        // // module 2
        // controle_programmation_c == "" || session_de_rattrapage_programmation_c == "" ||
        // controle_programation_pro == "" || session_de_rattrapage_programmation_pro == "" ||

        // // // module 1
        // controle_programation_web == "" || session_de_rattrapage_programation_web == "" ||
        // controle_merise == "" || session_de_rattrapage_merise == "" 

        0 > 10
    ) {
        alert('Veullez remplir tous les champs avant soumission. ');
    } else {

            //=====================Les moyennes de chaque matières ===========================//

        const moyenneMerise = calculMatiereMoyenne(controle_merise, session_de_rattrapage_merise);
        const moyenneprogrammationWeb = calculMatiereMoyenne(controle_programation_web, session_de_rattrapage_programation_web);


        const moyenneprogramation_procedurale = calculMatiereMoyenne(controle_programation_pro, session_de_rattrapage_programmation_pro);
        const moyenneprogrammation_c = calculMatiereMoyenne(controle_programmation_c, session_de_rattrapage_programmation_c);


        const moyenneteleinformatique = calculMatiereMoyenne(controle_teleinformatique, session_de_rattrapage_teleinformatique);
        const moyennesysteme_exploitation = calculMatiereMoyenne(controle_systeme_exploitation, session_de_rattrapage_systeme_exploitation);


        const moyennecompta_general = calculMatiereMoyenne(controle_compta_general, session_de_rattrapage_compta_general);
        const moyennecompta_des_societes = calculMatiereMoyenne(controle_compta_des_societes, session_de_rattrapage_compta_des_societes);


        const moyennetechnique_dexpression = calculMatiereMoyenne(controle_technique_dexpression, session_de_rattrapage_technique_dexpression);
        const moyenneanalyse_financiere = calculMatiereMoyenne(controle_analyse_financiere, session_de_rattrapage_analyse_financiere);


        const moyennedroit_travail = calculMatiereMoyenne(controle_droitdutravail, session_de_rattrapage_droitdutravail);
        const moyenneanglais = calculMatiereMoyenne(controle_anglais, session_de_rattrapage_anglais);

        //========== ajout de message au p ===========//

        merise.innerText = moyenneMerise;
        programmation_web.innerText = moyenneprogrammationWeb;

        programation_procedurale.innerText = moyenneprogramation_procedurale;
        programmation_c.innerText = moyenneprogrammation_c;

        teleinformatique.innerText = moyenneteleinformatique;
        systeme_exploitation.innerText = moyennesysteme_exploitation;

        compta_general.innerText = moyennecompta_general;
        compta_des_societes.innerText = moyennecompta_des_societes;

        technique_dexpression.innerText = moyennetechnique_dexpression;
        analyse_financiere.innerText = moyenneanalyse_financiere;

        droitdutravail.innerText = moyennedroit_travail;
        anglais.innerText = moyenneanglais;

        //=========================================================================================//

        //==================calcul du module avec le crédit========================================//

        //====================Module 1=============================================//

        // 1. S'assurer que les variables sont bien des nombres
        let moyenne1module1 = parseFloat(moyenneMerise.replace(',', '.'));
        let moyenne2module1 = parseFloat(moyenneprogrammationWeb.replace(',', '.'));

        let resultatmodule1calcul = (moyenne1module1 + moyenne2module1) / 2;
        let creditmodule1 = 0;
        let message1 = '';

        if (!isNaN(moyenne1module1) && !isNaN(moyenne2module1)) {
            if (resultatmodule1calcul >= 10) {
                creditmodule1 = 8;
                message1 = 'Module validé avec ' + creditmodule1 + ' crédits. Moyenne = ' + resultatmodule1calcul.toFixed(2);
                resultatmodule1.style.color = 'green';
                merise.style.backgroundColor = 'green';
                programmation_web.style.backgroundColor = 'green';
            } else {
                if (moyenne1module1 < 10 && moyenne2module1 < 10) {
                    creditmodule1 = 0;
                    message1 = 'Module NON validé, ' + creditmodule1 + ' crédit. Moyenne = ' + resultatmodule1calcul.toFixed(2);
                    resultatmodule1.style.color = 'red';
                    merise.style.backgroundColor = 'red';
                    programmation_web.style.backgroundColor = 'red';
                } else if (moyenne1module1 >= 10 && moyenne2module1 < 10) {
                    creditmodule1 = 4;
                    message1 = 'Module NON validé, ' + creditmodule1 + ' crédits. Moyenne = ' + resultatmodule1calcul.toFixed(2);
                    resultatmodule1.style.color = 'orange';
                    merise.style.backgroundColor = 'green';
                    programmation_web.style.backgroundColor = 'red';
                } else {
                    creditmodule1 = 4;
                    message1 = 'Module NON validé, ' + creditmodule1 + ' crédits. Moyenne = ' + resultatmodule1calcul.toFixed(2);
                    resultatmodule1.style.color = 'orange';
                    merise.style.backgroundColor = 'red';
                    programmation_web.style.backgroundColor = 'green';
                }
            }

            // Appliquer le message à l'élément
            
            resultatmodule1.innerText = message1;

        } else {
            resultatmodule1.innerText = 'Erreur : Les moyennes ne sont pas valides.';
            resultatmodule1.style.color = 'black';
        }


        //====================Module 2=============================================//

        // 1. S'assurer que les variables sont bien des nombres

        let moyenne1module2 = parseFloat(moyenneprogramation_procedurale.replace(',', '.'));
        let moyenne2module2 = parseFloat(moyenneprogrammation_c.replace(',', '.'));

        let resultatmodule2calcul = (moyenne1module2 + moyenne2module2) / 2;
        let creditmodule2 = 0.0;
        let message2 = '';

        if (!isNaN(moyenne1module2) && !isNaN(moyenne2module2)) {
            if (resultatmodule2calcul >= 10) {
                creditmodule2 = 6;
                message2 = 'Module validé avec ' + creditmodule2 + ' crédits. Moyenne = ' + resultatmodule2calcul.toFixed(2);
                resultatmodule2.style.color = 'green';
                programation_procedurale.style.backgroundColor = 'green';
                programmation_c.style.backgroundColor = 'green';
            } else {
                if (moyenne1module2 < 10 && moyenne2module2 < 10) {
                    creditmodule2 = 0;
                    message2 = 'Module NON validé, ' + creditmodule2 + ' crédits. Moyenne = ' + resultatmodule2calcul.toFixed(2);
                    resultatmodule2.style.color = 'red';
                    programation_procedurale.style.backgroundColor = 'red';
                    programmation_c.style.backgroundColor = 'red';
                } else if (moyenne1module2 >= 10 && moyenne2module2 < 10) {
                    creditmodule2 = 3;
                    message2 = 'Module NON validé, ' + creditmodule2 + ' crédits. Moyenne = ' + resultatmodule2calcul.toFixed(2);
                    resultatmodule2.style.color = 'orange';
                    programation_procedurale.style.backgroundColor = 'green';
                    programmation_c.style.backgroundColor = 'red';
                } else {
                    creditmodule2 = 3;
                    message2 = 'Module NON validé, ' + creditmodule2 + ' crédits. Moyenne = ' + resultatmodule2calcul.toFixed(2);
                    resultatmodule2.style.color = 'orange';
                    programation_procedurale.style.backgroundColor = 'red';
                    programmation_c.style.backgroundColor = 'green';
                }
            }
            resultatmodule2.innerText = message2;
        } else {
            resultatmodule2.innerText = 'Erreur : Les moyennes ne sont pas valides.';
            resultatmodule2.style.color = 'black';
        }
        



        //====================Module 3=============================================//

        // 1. S'assurer que les variables sont bien des nombres

        let moyenne1module3 = parseFloat(moyenneteleinformatique.replace(',', '.'));
        let moyenne2module3 = parseFloat(moyennesysteme_exploitation.replace(',', '.'));

        let resultatmodule3calcul = (moyenne1module3 + moyenne2module3) / 2;
        let creditmodule3 = 0.0;
        let message3 = '';

        if (!isNaN(moyenne1module3) && !isNaN(moyenne2module3)) {
            if (resultatmodule3calcul >= 10) {
                creditmodule3 = 6;
                message3 = 'Module validé avec ' + creditmodule3 + ' crédits. Moyenne = ' + resultatmodule3calcul.toFixed(2);
                resultatmodule3.style.color = 'green';
                teleinformatique.style.backgroundColor = 'green';
                systeme_exploitation.style.backgroundColor = 'green';
            } else {
                if (moyenne1module3 < 10 && moyenne2module3 < 10) {
                    creditmodule3 = 0;
                    message3 = 'Module NON validé, ' + creditmodule3 + ' crédits. Moyenne = ' + resultatmodule3calcul.toFixed(2);
                    resultatmodule3.style.color = 'red';
                    teleinformatique.style.backgroundColor = 'red';
                    systeme_exploitation.style.backgroundColor = 'red';
                } else if (moyenne1module3 >= 10 && moyenne2module3 < 10) {
                    creditmodule3 = 3;
                    message3 = 'Module NON validé, ' + creditmodule3 + ' crédits. Moyenne = ' + resultatmodule3calcul.toFixed(2);
                    resultatmodule3.style.color = 'orange';
                    teleinformatique.style.backgroundColor = 'green';
                    systeme_exploitation.style.backgroundColor = 'red';
                } else {
                    creditmodule3 = 3;
                    message3 = 'Module NON validé, ' + creditmodule3 + ' crédits. Moyenne = ' + resultatmodule3calcul.toFixed(2);
                    resultatmodule3.style.color = 'orange';
                    teleinformatique.style.backgroundColor = 'red';
                    systeme_exploitation.style.backgroundColor = 'green';
                }
            }
            resultatmodule3.innerText = message3;
        } else {
            resultatmodule3.innerText = 'Erreur : Les moyennes ne sont pas valides.';
            resultatmodule3.style.color = 'black';
        }


        //==================================Module 4=====================//


        let moyenne1module4 = parseFloat(moyennecompta_general.replace(',', '.'));
        let moyenne2module4 = parseFloat(moyennecompta_des_societes.replace(',', '.'));

        let resultatmodule4calcul = (moyenne1module4 + moyenne2module4) / 2;
        let creditmodule4 = 0.0;
        let message4 = '';

        if (resultatmodule4calcul >= 10) {
            creditmodule4 = 4;
            message4 = 'Module validé avec ' + creditmodule4 + ' crédits. Moyenne = ' + resultatmodule4calcul.toFixed(2);
            resultatmodule4.style.color = 'green';
            compta_general.style.backgroundColor = 'green';
            compta_des_societes.style.backgroundColor = 'green';
        } else {
            if (moyenne1module4 < 10 && moyenne2module4 < 10 ) {
                creditmodule4 = 0;
                message4 = 'Module NON validé, ' + creditmodule3 + ' crédits. Moyenne = ' + resultatmodule4calcul.toFixed(2);
                resultatmodule4.style.color = 'red';
                compta_general.style.backgroundColor = 'red';
                compta_des_societes.style.backgroundColor = 'red';
            } 
            else if (moyenne1module4 >= 10 && moyenne2module4 < 10 ) {
                creditmodule4 = 2;
                message4 = 'Module NON validé, ' + creditmodule4 + ' crédits. Moyenne = ' + resultatmodule4calcul.toFixed(2);
                resultatmodule4.style.color = 'orange';
                compta_general.style.backgroundColor = 'green';
                compta_des_societes.style.backgroundColor = 'red';
            }  else  {
                creditmodule4 = 2;
                message4 = 'Module NON validé, ' + creditmodule4 + ' crédits. Moyenne = ' + resultatmodule4calcul.toFixed(2);
                resultatmodule4.style.color = 'orange';
                compta_general.style.backgroundColor = 'red';
                compta_des_societes.style.backgroundColor = 'green';
            }
        }
        resultatmodule4.innerText = message4;

    // =========================================Module 5 ==============================//

    // c'est de la ouf //

        let moyenne1module5 = parseFloat(moyennetechnique_dexpression.replace(',', '.'));
        let moyenne2module5 = parseFloat(moyenneanalyse_financiere.replace(',', '.'));
        
        let resultatmodule5calcul = (moyenne1module5 + moyenne2module5) / 2;
        let creditmodule5 = 0.0;
        let message5 = '';

        if (resultatmodule5calcul >= 10) {
            creditmodule5 = 4;
            message5 = 'Module validé avec ' + creditmodule5 + ' crédits. Moyenne = ' + resultatmodule5calcul.toFixed(2);
            resultatmodule5.style.color = 'green';
            technique_dexpression.style.backgroundColor = 'green';
            analyse_financiere.style.backgroundColor = 'green';
        } else {
            if (moyenne1module5 < 10 && moyenne2module5 < 10 ) {
                creditmodule5 = 0;
                message5 = 'Module NON validé, ' + creditmodule5 + ' crédits. Moyenne = ' + resultatmodule5calcul.toFixed(2);
                resultatmodule5.style.color = 'red';
                technique_dexpression.style.backgroundColor = 'red';
                analyse_financiere.style.backgroundColor = 'red';
            } 
            else if (moyenne1module5 >= 10 && moyenne2module5 <10 ) {
                creditmodule5 = 2;
                message5 = 'Module NON validé, ' + creditmodule4 + ' crédits. Moyenne = ' + resultatmodule5calcul.toFixed(2);
                resultatmodule5.style.color = 'orange';
                technique_dexpression.style.backgroundColor = 'green';
                analyse_financiere.style.backgroundColor = 'red';
            }  else  {
                creditmodule5 = 2;
                message5 = 'Module NON validé, ' + creditmodule5 + ' crédits. Moyenne = ' + resultatmodule5calcul.toFixed(2);
                resultatmodule5.style.color = 'orange';
                technique_dexpression.style.backgroundColor = 'red';
                analyse_financiere.style.backgroundColor = 'green';
            }
        } 


        resultatmodule5.innerText = message5;

        // =========================================Module 6 ==============================//
    
        // c'est de la ouf //
    
            let moyenne1module6 = parseFloat(moyennedroit_travail.replace(',', '.'));
            let moyenne2module6 = parseFloat(moyenneanglais.replace(',', '.'));
            
            let resultatmodule6calcul = (moyenne1module6 + moyenne2module6) / 2;
            let creditmodule6 = 0.0;
            let message6 = '';
    
            if (resultatmodule6calcul >= 10) {
                creditmodule6 = 2;
                message6 = 'Module validé avec ' + creditmodule6 + ' crédits. Moyenne = ' + resultatmodule6calcul.toFixed(2);
                resultatmodule6.style.color = 'green';
                droitdutravail.style.backgroundColor = 'green';
                anglais.style.backgroundColor = "green"
            } else {
                if (moyenne1module6 < 10 && moyenne2module6 < 10 ) {
                    creditmodule6 = 0;
                    message6 = 'Module NON validé, ' + creditmodule5 + ' crédits. Moyenne = ' + resultatmodule6calcul.toFixed(2);
                    resultatmodule6.style.color = 'red';
                    droitdutravail.style.backgroundColor = 'red';
                    anglais.style.backgroundColor = 'red';
                } 
                else if (moyenne1module6 >= 10 && moyenne2module6 <10 ) {
                    creditmodule6 = 1;
                    message6 = 'Module NON validé, ' + creditmodule6 + ' crédits. Moyenne = ' + resultatmodule6calcul.toFixed(2);
                    resultatmodule6.style.color = 'orange';
                    droitdutravail.style.backgroundColor = 'green';
                    anglais.style.backgroundColor = 'red';
                }  else  {
                    creditmodule6 = 1;
                    message6 = 'Module NON validé, ' + creditmodule6 + ' crédits. Moyenne = ' + resultatmodule6calcul.toFixed(2);
                    resultatmodule6.style.color = 'orange';
                    droitdutravail.style.backgroundColor = 'red';
                    anglais.style.backgroundColor = 'green';
                }
            } 
    
    
            resultatmodule6.innerText = message6;


        //===========================RESULTAT DEFINITIF HHHHHH========================//

        
        const creditfinal = creditmodule1 + creditmodule2 + creditmodule3 + creditmodule4 + creditmodule5 + creditmodule6;
        const moyennefinal = ((resultatmodule1calcul + resultatmodule2calcul + resultatmodule3calcul + resultatmodule4calcul + resultatmodule5calcul + resultatmodule6calcul)/5).toFixed(2);

        const semestrecredit = document.getElementById("semestrecredit");
        const semestremoyenne = document.getElementById("semestremoyenne");

        if (creditfinal == 30) {

            semestrecredit.innerText = 'Félicitation ! Vous avez validé le semestre 3. Crédit de :' + creditfinal;
            semestremoyenne.innerText = 'Avec une moyenne de : ' + moyennefinal;
            semestrecredit.style.color = 'green';
            semestremoyenne.style.color = 'green';
            semestrecredit.style.fontWeight = "900";
            semestremoyenne.style.fontWeight = '900'

        } else  {
            
            semestrecredit.innerText = 'Courage! Crédit de : ' + creditfinal;
            semestremoyenne.innerText = 'Avec une moyenne de : ' + moyennefinal;
            semestrecredit.style.color = 'orange';
            semestremoyenne.style.color = 'orange';

        }
        
        
    }

})

