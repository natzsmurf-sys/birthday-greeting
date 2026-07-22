document.addEventListener("DOMContentLoaded", () => {

    const members = [

        {
            name: "JC",
            message: `Dear Loisie,

Happiest birthday, my Loisie! 🤍

Your smile and your presence are truly some of the greatest gifts this world has ever been blessed with. I am beyond grateful to be your friend, and I always will be.

We may not have had the chance to witness each other grow up as kids, but I'm so thankful that we get to support one another as we continue healing and nurturing our inner children. You will always be my best, best friend and my twin. 👯🏻‍♀️

I'll be here as you bloom into an even more beautiful woman, an amazing wife, and a wonderful mother someday. And whenever doubt starts to grow in your heart, just imagine me snipping it away, because I would never let it take root where you are meant to be filled with blessings, love, and light.

I love you so much, twin. I can't wait to see you again and celebrate many more birthdays together. Happy birthday! 🎂✨

Love,
JC`
        },

        {
            name: "Jonathan",
            message: `Dear Mama Lois,

Hiii maa, happy happy birthday!

Sana masaya ang araw mo kahit wala kami diyan sa Davao.

Naalala ko na sinabi mo dati na gusto mong makatanggap ng ganito sa birthday mo, kaya inaral ko talaga ang HTML, CSS, at JavaScript para magawa 'to.

I hope you like it.

Bakasyon ka na rito sa Manilaaaaa!

Love,
Jonathan`
        },

        { name: "Jude", message: `Dear Mama Lois,

Hi, Ma! Happiest Birthday po!

There are a lot of things that I want to say and thank you. First, I thank you for introducing and picking me to be a part of SSC. You may not know this, but actually, it was my intention to finish college na walang sinasalihang club or org. I thought CS will be my first and last school org. But then, SSC happened.

Knowing that you picked me and suggested that I should join SSC, warmed my heart, as it shows how you trust me and how you want me to improve as a student and a person. I can say that I am proud to be a part of SSC (even though di masyado nagtagal HAHAHAHA).

Thank you for the things you have done and said sakin in the past that really helped me to improve as a person and helped me to somewhat come back into my old self noong sobrang lungkot ko. Those nights na magchachat ako sayo ng super late just to say my thoughts and rant about sa mga bagay bagay. Thank you for always listening and making me feel heard.

Also, I would like to thank you for being part para makilala ko si Trisha. if di ako nainvite sa pagiging SSC, and if di mo ako hinelp to approach her and tell her the right things, baka hindi kami naging close huhuhu (hala nalongkot HAHAHAHA).

Thank you for always making me and my kapatids feel seen, appreciated, considered, and loved. Ang dami naming memories with you na talagang dadalhin namin habang buhay.

Thank you for being such a meaningful part of my SHS and college journey. Meeting you, spending time with you, and sharing so many memories with you and with my kapatids will always have a special place in my heart.

I hope you continue to have a life filled with happiness and countless beautiful memories together with Dad. You deserve all of the good things that happened and will happen sayo in the nearest future.

I love you so much, Ma! Happiest Birthday again! Enjoy your special day, and see you soonest po!

Love,
Jude` },
        { name: "Kurt", message: "" },
        { name: "Nicky", message: `Dear Mama Lois,

Hi po miss masayang ka arawan sainyo BHAHAHAHAH de jok happy birthday po sa pinaka maganda at pinaka mabait na tao sa buong planet miss thank you po sa lahat ng mga ginawa niyo po saamin specially saakin thank you po miss sa pag tulong saakin sa sobrang kungkot kong buhay napasaya niyo ako kahit sobrang lungkot ko.

sorry miss me lasing simula sa pangalawang thank you hehe wala ako masabi miss kay di ke magaling sa mga heartfelt message sheesh basta miss love na love ko po kayo miss kahit saglit lang pag sasama natin miss sana miss punta na ulit kayo dito miss ko na kayo bwisiten at mag sturdy sa harap niyo yun lang miss, miss you miss

Love,
Nicky` },
        { name: "Sherbie", message: "" },
        { name: "Eizen", message: "" },
        { name: "Kelly", message: "" },
        { name: "Seb", message: `Dear Mama Lois,

thank you for being my guiding light miss lois. joining the ssc fam was the best thing that happened sa buong college life ko, dahil sayo miss nakakilala ako ng 30+ na kapatid na na same wavelength sa akin, it helped me get through the school year. I wish you nothing but the best things in life starting today. luv u miss lois!

Love,
Seb` },
        { name: "Carl", message: `Dear Mama Lois,

happy happy birthday po mama lois, salamat po sa konting bondings, chika, and sa pagkinig sa mga rants ko. salamat din po na nag tiwala ka sakin na hindi ako ganong tao, sorry po kung ganon po naging decision ko. very thankful po ako kahit hindi po tayo naging super close. happy birthday po ulit ma, enjoy ur day, mbtc<33. 

Lovelots,
Carl` },
        { name: "Stephanie", message: `Dear Mama Lois,

happiest birthday po, ms loissss!!! 

thank you ma'am, dahil po sa inyo, nalaman ko po na may SAO pala, na nag eexist po pala ang SAO sa STI. you are the best ms, dahil sa sandali po nating pagsasama, sobrang dami pong nangyari. 
sa inyo ko lang po naranasan magkaroon ng ms, nanay, ate, at kaibigan. 

thank you po sa lahat ng advises sa buhay, pag aaral, lovelife, at kung paano po wag magpa-api sa ibang tao. lalong lalo na po sa walang sawang pag iintindi po sa amin. 

thank you po ma'am for always being proud of us, your ssc babies. we're truly grateful for your love, care, and constant support. we love and appreciate you so much po ms lois namin!! 

wish ko po na masaya po kayo palagi, magkaroon ng happy family with doc, at tuloy tuloy ang sakses sa life. 

nandito po kami palagi ma'am (sana ma-invite sa kasal) 

I LOVEEEEE YOUUUUU POOO, MS LOISSS! MISS NA MISS NA KITA, NAIIYAK AKO PALAGI MS KAPAG NAAALALA KITAAAA 🙁🙁

Love,
Steph` },
        { name: "MJ", message: `Dear Mama Lois,

hi ms! happy birthday. i hope you are doing great d'yan. i hope you are happy and safe everyday. even though po na di tayo magkakasama or malayo, I'm always here po for you. 

Please know po na i really appreciate and treasure all the bond and chikahan po natin. thank you po sa mga advice and lesson na ginagawa mo po for us. We are lucky po to have you ( i'm not saying that po kasi bday mo po, but because it's the truth). 

My college story become more meaningful kase po sa relationship na nagkaroon tayo. i miss you so much, ms. see you soonest po hehe. i love you, ms :)

Love,
MJ` },
        { name: "Emman", message: `Dear Mama Lois,

Hello Mawm!!

ang oa man pakingan pero ang laking impact sa akin nung dumating ka sa buhay ko, sobra! Sobrang dami kong natutunan sayo lalo po ang maging UNBOTHERED and SELF RESPECT. 

Sobrang nakakamiss ka po! Maraming maraming salamat sayo kase po lagi ka pong nandiyan para sa amin. Salamat sa mga chismis, learnings and everything about leadership. Uwi kana ms!!

Ily!

Love,
Emman` },
        { name: "Angeline & Mico", message: `Dear Mama Lois,

Happy birthday ms lois! Ingat palagi ms dadayo kami dyan pag nakapag ipon ipon na haha, happy birthday bini mam lois ❤️

Love,
Maganda at poging anak` },
        { name: "Faye", message: "" },
        { name: "Joice", message: `Dear Mama Lois,

Hi, Ms!

Happy happy Birthday, mom Erica Lois!!! 🤗🏻 I am so, soooo grateful for you, Ms. Thank you for being the best org adviser, listener, and bestie. I wish nothing but the bestest for you, mom. You deserve all the good things, love, and happiness in life. 🤍

Thank you for making sure that we are loved, valued, heard, and appreciated, because of you po I became more confident to express myself and be the best version of myself. 🥺💗 I value you po so muchieee. 💗 I miss you so much motherrr, miss ko na po pumunta sa HQ para mag “Hi” sainyo huhu, punta ka na Alabang Ms hahahaha. 

Happy Birthday again, Ms! I love and miss you po so much! See you soon pooo! 💗

Love,
Joice 💘` },
        { name: "Ali", message: "" },
        { name: "Lovi", message: `Dear Mama Lois,

i’ve honestly run out of words to express my gratitude, and i’m pretty sure i’ve told you this countless times already, but you are such a huge part of who i am today.

Your kindness and compassion are beyond this world po. if you hadn’t noticed that day that your daughter’s visit was actually a masked cry for help, i probably wouldn’t have listened to myself and would still be suffering on a path i never wanted for myself. 

Thank you for existing and thank you for existing the way you do po. you’ll always have us, the way we’ve always had you. happy birthday to one of the most beautiful souls i know!! i love you, miss! 🤍

Love,
Lovi` },
        { name: "Patrixia", message: `Dear Mama Lois,

Happy Birthday, Ms. Lois! 

Thank you so much for always guiding us, even from afar. No matter the distance, you’ve always made your presence felt whenever we needed you, despite your incredibly busy schedule.

I am so deeply grateful for every lesson, tough love moment, shared laugh, and tearful memory we experienced together. Even though it was only for a few months, your impact on who I am today is beyond words. 
Thank you for constantly reminding us of our worth and showing us how much you truly care.

I hope this year brings you countless unforgettable memories, boundless joy, and endless laughter. We love you so much, Mom! Wishing you the happiest birthday! ❤️

Love,
Pat` },
        { name: "Trisha", message: `Dear Mama Lois,

HI MAMA, HAPPY HAPPY BIRTHDAY!💐💗 

I just wanted to say thank you for always being there for me/us. Even though few  months lang tayo nagkasama, I'm still very grateful because I've learned a lot from you, and you will always be in my heart. You're the loveliest person I've ever met. I really really miss you already huhu, I wish you had good health, happiness and more birthdays to come because I believe you deserve all the love and blessings in the world.

I LOVE YOU MAMA!🌷

Love,
tulip` },
        { name: "Althea", message: `Dear Mama Lois,

greetings for mama lois! 🤍

happiest birthday, our mother. we’re still yearning for a mother figure in sti like you, sti life became so dim when you left but we know for sure that you also miss us every single day. wishing that you are still here to guide and nurture us, but even though you are not here physically, we still feel you emotionally.

i am so above grateful ms lois that you came into our life, well you came in our sophomore year but it feels like you are with us all along, i always thanks to the Lord that he give us not only a mother but also a shoulder to lean and cry on.

i am so happy to all of your achievements, i know how bumpy the road you were riding on, but still you didn’t give up, i know little lois will always be proud of you. thank you for taking care of us 🤍

mahal na mahal ka po namin ms, kayo po ni doc! please take care always, we really miss you 🤍

Love,
Thea (one of your tulips) 🌷` },
        { name: "Duanne", message: "" },
        { name: "Abegail", message: "" },
        { name: "Angel", message: "" },
        { name: "Jillian", message: "" },
        { name: "Cristel", message: `Dear Mama Lois,

Happy Birthday, Ms. Lois! 🌸✨
Thank you for always being so supportive, kind, and approachable. Working/learning with you is always a great experience in all ways! May your day be as bright and wonderful just like you. Enjoy your special day Ms. Lois!

Love,
telly💗` },
        { name: "Lee", message: "" }

    ];

    let current = 0;

    const memberName = document.getElementById("memberName");
    const memberMessage = document.getElementById("memberMessage");

    const pageCounter = document.getElementById("pageCounter");

    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");

    const cardsScene = document.getElementById("cardsScene");
    const endingScene = document.getElementById("endingScene");

    function loadCard(index, direction = "next") {

        const card = document.querySelector(".message-card");

        card.classList.remove(
            "cardInRight",
            "cardOutLeft",
            "cardInLeft",
            "cardOutRight"
        );

        if (direction === "next") {

            card.classList.add("cardOutLeft");

        } else {

            card.classList.add("cardOutRight");

        }

        setTimeout(() => {

            const member = members[index];

            // Letter Title
            memberName.textContent = member.name;

            // Reset scroll position for the
            // new message (so switching cards
            // never leaves a long message
            // scrolled halfway down)
            memberMessage.scrollTop = 0;

            // Message
            if (member.message.trim() !== "") {

                memberMessage.textContent = member.message;

            } else {

                memberMessage.textContent =
`Dear Lois,

Waiting for ${member.name}'s birthday message.

Love,
${member.name}`;

            }

            // Counter
            pageCounter.textContent =
                `${index + 1} / ${members.length}`;

            // Finish Button
            if (index === members.length - 1) {

                nextBtn.textContent = "Finish ❤️";

            } else {

                nextBtn.textContent = "Next ▶";

            }

            card.classList.remove(
                "cardOutLeft",
                "cardOutRight"
            );

            if (direction === "next") {

                card.classList.add("cardInRight");

            } else {

                card.classList.add("cardInLeft");

            }

        }, 220);

    }

    nextBtn.addEventListener("click", () => {

        if (current === members.length - 1) {

            cardsScene.classList.remove("show");

            /*
                Cards fade out first.
                The ending scene appears after
                a short silence.
            */

            setTimeout(() => {

                endingScene.classList.add("show");

            }, 1800);

            return;

        }

        current++;

        loadCard(current, "next");

    });

    prevBtn.addEventListener("click", () => {

        if (current > 0) {

            current--;

            loadCard(current, "prev");

        }

    });

    loadCard(current);

});