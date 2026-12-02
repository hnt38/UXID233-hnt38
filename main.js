
//Start of const for 12 zodiac signs 

const zodiac_signs = [ 
    { 
        name: "Aries", 
        character: "Barret Wallace", 
        date_range: "March 21 - April 19", 
        start: { month: 3, day: 21 }, 
        end: { month: 4, day: 19 },  
        image: "images/barret_resize.jpg",
        audio: "audio/barret.mp3" 
    }, 
    {
        name: "Taurus", 
        character: "Tifa Lockhart", 
        date_range: "April 20 - May 20", 
        start: { month: 4, day: 20 },
        end: { month: 5, day: 20 },
        image: "images/tifa2.jpg",
        audio: "audio/tifa.mp3" ,
    }, 
    { 
        name: "Gemini", 
        character: "Zack Fair",
        date_range: "May 21 - June 20",
        start: { month: 5, day: 21 },
        end: { month: 6, day: 20 },
        image: "images/zack.jpg",
        audio: "audio/zack.mp3"
    }, 
    { 
        name: "Cancer", 
        character: "Yuffie Kisaragi",
        date_range: "June 21 - July 22",
        start: { month: 6, day: 21 },   
        end: { month: 7, day: 22 },
        image: "images/yuffie.jpg",
        audio: "audio/yuffie.mp3"
    }, 
    { 
        name: "Leo", 
        character: "Cloud Strife",
        date_range: "July 23 - August 22",
        start: { month: 7, day: 23 },
        end: { month: 8, day: 22 },
        image: "images/cloud_resize.jpg",
        audio: "audio/cloud.mp3.mp3"
    }, 
    { 
        name: "Virgo",
        character: "Aerith Gainsborough", 
        date_range: "August 23 - September 22", 
        start: { month: 8, day: 23 },
        end: { month: 9, day: 22 },
        image: "images/aerith_resize.jpg",
        audio: "audio/aerith.mp3"
    },
    { 
        name: "Libra",
        character: "Vincent Valentine",
        date_range: "September 23 - October 22",
        start: { month: 9, day: 23 },
        end: { month: 10, day: 22 },
        image: "images/vincent.jpg",
        audio: "audio/vincent.mp3"
    }, 
    {
        name: "Scorpio",
        character: "Sephiroth",
        date_range: "October 23 - November 21",
        start: { month: 10, day: 23 },
        end: { month: 11, day: 21 },
        image: "images/sephiroth_resize.jpg",
        audio: "audio/sephiroth.mp3"
    }, 
    { 
        name:"Sagittarius",
        character: "Reno", 
        date_range: "November 22 - December 21", 
        start: { month: 11, day: 22 },
        end: { month: 12, day: 21 },
        image: "images/reno_resize.jpg",
        audio: "audio/Reno.mp3"
    },
    {
        name: "Capricorn",
        character: "Rufus Shinra", 
        date_range: "December 22 - January 19",
        start: { month: 12, day: 22 },
        end: { month: 1, day: 19 },
        image: "images/rufus_resize.jpg",
        audio: "audio/Rufus.mp3"
    },
    {
        name:"Aquarius", 
        character: "Tseng",
        date_range: "January 20 - February 18", 
        start: { month: 1, day: 20 }, 
        end: { month: 2, day: 18 }, 
        image: "images/tseng_resize.jpg", 
        audio: "audio/Rude.mp3"
    },
    {
        name: "Pisces",
        character: "Genesis", 
        date_range: "February 19 - March 20", 
        start: { month: 2, day: 19 }, 
        end: { month: 3, day: 20 }, 
        image: "images/genesis_resize.jpg", 
        audio: "audio/Gensis.mp3"
    } 
] 

// Source: Course Lectue Notes 
function get_date_value(month, day) { 
    return month * 100 + day; 
} 
 // a look up function that uses a loop and a range to check over the data 
function find_date(month, day) {
    const targetValue = get_date_value(month, day);

    for (const sign of zodiac_signs) {
        const startValue = get_date_value(sign.start.month, sign.start.day);
        const endValue = get_date_value(sign.end.month, sign.end.day);
        const wraps = startValue > endValue; // Check if the date range wraps around the year

        if (!wraps && targetValue >= startValue && targetValue <= endValue) { 
            return sign;
        } 
        if (wraps && (targetValue >= startValue || targetValue <= endValue)) {
            return sign;
        } 
    } 
    return null;
}  
function play_character_audio(audio_path) {
    if (!audio_path) return;
    const characterAudio = new Audio(audio_path);
    characterAudio.play().catch(err => console.log("Audio play blocked/failed:", err));
} 


//  Find the different  elements on the page:
const sign_container = document.querySelector('#signContainer'); // Container for the zodiac sign cards
const date_input = document.querySelector('input#birthDate'); // Input field for the birth date
const lookup_btn = document.querySelector('button#lookupBtn'); // Button to trigger the lookup
const output_area = document.querySelector('#outputArea'); // Area to display the lookup results
       

// AI: prompt "generate DOM rendering loop for signContainer buttons"
// — Gemini, 2026-11-15. Modified to use snake_case and integrate audio playback.
if (sign_container && output_area) {
    
    zodiac_signs.forEach(sign => {
        const char_button = document.createElement('button');
        char_button.type = 'button'; 
        char_button.textContent = `${sign.character} (${sign.name})`;

        //add event listener using addEventListener (lecture notes)
        char_button.addEventListener('click', (event) => { 

            if (sign.audio) { 
                const characterAudio = new Audio(sign.audio); 
                characterAudio.play();
                
            };
            // Clear previous results from the output area
            output_area.textContent = '';

            // Create a new result container to display the clicked character
            const resultDiv = document.createElement('div');
            resultDiv.classList.add('result-item');

            const heading = document.createElement('h3');
            heading.textContent = `Zodiac Sign: ${sign.name}`;
            resultDiv.appendChild(heading);

            const desc = document.createElement('p');
            desc.textContent = `FF7 Character: ${sign.character} | Date Range: ${sign.date_range}`;
            resultDiv.appendChild(desc);

            // Append the generated result to the live region output area
            output_area.appendChild(resultDiv);
        });

        // 4. Add the finished button into your HTML container grid
        sign_container.appendChild(char_button);
    });
} 
 
// AI: prompt "write birthday lookup button click event listener with validation and image rendering"
// — Gemini, 2026-11-15. Modified to handle element selectors and output reset.
if (lookup_btn && date_input && output_area) {

    lookup_btn.addEventListener('click', () => {

        const text = date_input.value;

        if (!text) {
            output_area.textContent = 'Please enter a valid date.';
            return;
        }

        const [year, monthStr, dayStr] = text.split('-');
        const month = parseInt(monthStr, 10);
        const day = parseInt(dayStr, 10);

        const matched_sign = find_date(month, day);

        output_area.textContent = '';

        const result_div = document.createElement('div');
        result_div.classList.add('result-item');



        if (matched_sign) {
            const zodiac = document.createElement('h3');
            zodiac.textContent = `Zodiac Sign: ${matched_sign.name}`; 



            const char_img = document.createElement('img'); 
            char_img.src = matched_sign.image;
            char_img.alt = matched_sign.character;
            char_img.classList.add('result-image');



            const char_text = document.createElement('p');
            char_text.textContent = `FF7 Character: ${matched_sign.character} | Date Range: ${matched_sign.date_ange}`;



            result_div.appendChild(zodiac); 
            result_div.appendChild(char_text); 
            result_div.appendChild(char_img);  
           
            play_character_audio(matched_sign.audio); 
        } else {

            result_div.textContent = 'No matching zodiac sign found.';

        }
        output_area.appendChild(result_div);
    });

const help_btn = document.querySelector('#helpToggleBtn');
const help_content = document.querySelector('#helpContent');
// AI: prompt "write toggle logic for collapsible help panel with aria-expanded update"
// — Gemini, 2026-11-15. Modified to use snake_case and match element IDs.
if (help_btn && help_content) {
    help_btn.addEventListener('click', () => {
        const is_hidden = help_content.hasAttribute('hidden');
        
        if (is_hidden) {
            help_content.removeAttribute('hidden');
            help_btn.setAttribute('aria-expanded', 'true');
            help_btn.textContent = '✕ Close Help';
        } else {
            help_content.setAttribute('hidden', '');
            help_btn.setAttribute('aria-expanded', 'false');
            help_btn.textContent = '❓ How to Use This App';
        }
    });
}
}





