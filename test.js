// ram ram

const sentences=[
    //eassy sentence
{ difficulty: "easy", text: "I love coding."},
{ difficulty: "easy", text: "The sun rises in the east." },
{ difficulty: "easy", text: "I enjoy listening to music." },
{ difficulty: "easy", text: "Birds fly in the blue sky." },
{ difficulty: "easy", text: "Reading books is a good habit." },
{ difficulty: "easy", text: "My family makes me happy." },
{ difficulty: "easy", text: "Fresh air is good for health." },
{ difficulty: "easy", text: "Traveling helps us explore new places." },
{ difficulty: "easy", text: "Water is important for every living thing." },
{ difficulty: "easy", text: "A smile can make someone's day better." },
{ difficulty: "easy", text: "Every morning brings a new opportunity." },
{ difficulty: "easy", text: "One day, a rabbit met a turtle in the forest. They decided to have a race." },
{ difficulty: "easy", text: "Riya woke up early and went to the park. She saw a beautiful rainbow in the sky." },
{ difficulty: "easy", text: "A farmer planted a small seed. Every day, he gave it water and watched it grow." },
{ difficulty: "easy", text: "Tom forgot his lunch at home. His best friend shared a sandwich with him." },
{ difficulty: "easy", text: "A little boy found a puppy near his house. He gave it some food and water." },

//Medium sentence
{ difficulty: "medium", text: "The mountains look beautiful during the sunrise." },
{ difficulty: "medium", text: "Good habits can make a big difference in life." },
{ difficulty: "medium", text: "The internet connects people from different countries." },
{ difficulty: "medium", text: "Wild animals play an important role in nature." },
{ difficulty: "medium", text: "Traveling teaches us about different cultures and traditions." },
{ difficulty: "medium", text: "Regular exercise keeps our body healthy and active." },
{ difficulty: "medium", text: "Kindness is a simple way to make the world better." },
{ difficulty: "medium", text: "The ocean contains thousands of fascinating marine species." },
{ difficulty: "medium", text: "A positive attitude helps us face difficult situations." },
{ difficulty: "medium", text: "Modern technology has changed the way people communicate." },
{ difficulty: "medium", text: "Maya discovered an old wooden box in her grandmother's attic. Inside it, she found letters from another time." },
{ difficulty: "medium", text: "A fisherman went to the sea early in the morning. Instead of catching fish, he rescued a small bird trapped in a net." },
{ difficulty: "medium", text: "A boy wanted to become a scientist, but everyone laughed at his dreams. He continued learning and never gave up." },
{ difficulty: "medium", text: "During a rainy evening, two strangers met at a bus stop. A simple conversation turned into a lifelong friendship." },
{ difficulty: "medium", text: "A young traveler entered a small village during sunset. An old man offered him food and a place to rest." },

//Hard sentence
{ difficulty: "hard", text: "The universe contains billions of galaxies, each with countless stars." },
{ difficulty: "hard", text: "Environmental protection requires awareness, responsibility, and collective action." },
{ difficulty: "hard", text: "Photography captures beautiful moments that might otherwise be forgotten." },
{ difficulty: "hard", text: "Scientific discoveries have transformed healthcare, communication, and transportation." },
{ difficulty: "hard", text: "Maintaining a healthy lifestyle requires discipline, balance, and consistency." },
{ difficulty: "hard", text: "Historical monuments preserve valuable stories about ancient civilizations." },
{ difficulty: "hard", text: "Artificial intelligence is influencing industries across the modern world." },
{ difficulty: "hard", text: "The diversity of nature makes our planet incredibly fascinating." },
{ difficulty: "hard", text: "Successful journeys often begin with courage, patience, and determination." },
{ difficulty: "hard", text: "Climate change presents serious challenges for future generations." },
{ difficulty: "hard", text: "Deep inside a mysterious forest, a young explorer discovered an ancient building covered with green vines. Curious about its history, she carefully opened the massive wooden door." },
{ difficulty: "hard", text: "An ordinary village experienced an unexpected power failure one night. While searching for candles, a young boy noticed strange lights moving across the distant mountains." },
{ difficulty: "hard", text: "A successful businessman returned to his hometown after twenty years. Walking through familiar streets, he remembered the people who had helped him achieve his dreams." },
{ difficulty: "hard", text: "A group of friends planned a weekend adventure in the mountains. Their journey became challenging when heavy rainfall blocked the road, but teamwork helped them find another way." },
{ difficulty: "hard", text: "An old librarian discovered a handwritten diary hidden behind a bookshelf. Its mysterious entries described a forgotten story that had remained secret for several generations." }
]
 const sentence = document.querySelector('.sentence')
 const newtext = document.querySelector('.new-text')
 const typinginput = document.querySelector('.typing-input')
 const startbtn = document.querySelector('.start-btn')
 const difficulty = document.querySelector("#difficulty")
 const time = document.querySelector('.time');
 const words = document.querySelector("#words")
 const wrongword = document.querySelector("#wrong-word")
 const wpm = document.querySelector("#wpm")
 const accuracy = document.querySelector("#accuracy")
 const refreshBtn = document.querySelector("#refresh")
 let totalwords = 0;
 let totalwrongwords = 0;
 let wrongwords = 0;
 let wordstyped = 0;
 let currentwords = 0;
 let correctword;
 let totalcorrectword;
 let Accuracy;
/*function randomsentence()
{
    const randomIndex = Math.floor(Math.random()* sentences.length)
     return sentences[randomIndex];
}*/

 function getsentence(){
    if(difficulty.value === "Easy"){
    const easysentences = sentences.filter((item)=>{
        return item.difficulty ==="easy";
         })
        const randomIndex = Math.floor(Math.random()* easysentences.length)
        return easysentences[randomIndex];
 }

 else if(difficulty.value === "Medium"){
    const mediumsentences = sentences.filter((item)=>{
        return item.difficulty === "medium";
    })
    const randomIndex = Math.floor(Math.random()* mediumsentences.length)
    return mediumsentences[randomIndex]
 }
 else if(difficulty.value === "Hard"){
    const hardsentences = sentences.filter((item)=>{
        return item.difficulty === "hard";
    })
   const randomIndex = Math.floor(Math.random()* hardsentences.length)
      return hardsentences[randomIndex]
 }
}
    newtext.disabled=true;
    newtext.addEventListener('click',()=>{
    result = getsentence()
    sentence.textContent = result.text
    typinginput.value=""
    //typinginput.disabled = true;
    });
    
let interval = null;
let timeleft=60;
    typinginput.disabled=true;
    function starttest(){
        if(interval !== null){
            return;
        }
        const result = getsentence()
        sentence.textContent = result.text
        typinginput.disabled=false
        newtext.disabled = false
        typinginput.value="";
         timeleft = 60
       time.textContent = timeleft;
       totalwords = 0;
       words.textContent = totalwords;
       totalwrongwords = 0;
       wrongword.textContent = totalwrongwords;
       totalcorrectword = 0;
       wpm.textContent = totalcorrectword
       Accuracy = 0+"%";
       accuracy.textContent = Accuracy;


       
         interval = setInterval(()=>{
            timeleft--;
            //console.log(timeleft);
            time.textContent=timeleft +"sec" 

            if(timeleft === 0){
          clearInterval(interval);
          typinginput.disabled = true
          interval = null;

          // words count

          totalwords = totalwords + currentwords;
          currentwords = 0;
          words.textContent= totalwords;

          //wrong words

          totalwrongwords +=wrongwords;
          wrongword.textContent = totalwrongwords;

          //wpm
          calculateWPM();

          //accuracy
           calculateaccuracy();
        }
        },1000)
    }
    startbtn.addEventListener('click',starttest)
     
     typinginput.addEventListener('input',()=>{
         const input = typinginput.value;
          const given = sentence.textContent;
          const inputwords =input.trim() === "" ? [] : input.trim().split(/\s+/);
          const givenwords = given.trim().split(/\s+/);

          wordstyped = input ==="" ? 0: input.trim().split(/\s+/).length;
         
          currentwords = wordstyped;


       if(
        input.trim() !=="" &&
       input.endsWith(" ") &&
        inputwords.length === givenwords.length 
       ){    
       const result = getsentence()
            sentence.textContent = result.text;
            typinginput.value=""
             totalwords = totalwords + currentwords;
             currentwords = 0;
             words.textContent = totalwords
        
        //words.textContent= totalwords; it does not give correct result when time time is over the type words are not count 
    
         totalwrongwords +=wrongwords;
         // console.log(wrongwords);
         wrongword.textContent = totalwrongwords;
    }
        //correct word
       
        correctword =0;
        inputwords.forEach((word,index)=> {
            if(word.toLowerCase() === givenwords[index] ?. toLowerCase()){
                correctword++;
                //console.log(correctword);  
            }
        });
         //console.log(correctword);
          wrongwords = wordstyped - correctword;
          //totalwrongwords +=wrongwords;
         // console.log(wrongwords);
         //wrongword.textContent = totalwrongwords;
    
        
        })

        //wpm calculate
        function calculateWPM(){
            totalcorrectword = totalwords - totalwrongwords;
           let WPM = totalcorrectword/(60/60)
           wpm.textContent = WPM;
        }

        //accuracy calculate
        function calculateaccuracy(){
         totalcorrectword = totalwords - totalwrongwords;
         Accuracy = (totalcorrectword/totalwords)*100;
         accuracy.textContent = Accuracy.toFixed(2) +"%";
        }

        // refresh
        function refresh(){
            newtext.disabled = true;
            typinginput.disabled=true;
            typinginput.value="";
            clearInterval(interval)
            interval=null;
         timeleft = 60 +"sec"
         sentence.textContent=" sentence will appear here..."
       time.textContent = timeleft;
       totalwords = 0;
       words.textContent = totalwords;
       totalwrongwords = 0;
       wrongword.textContent = totalwrongwords;
       totalcorrectword = 0;
       wpm.textContent = totalcorrectword
       Accuracy = 0+"%";
       accuracy.textContent = Accuracy;
        }
        refreshBtn.addEventListener('click',refresh)
