// document.addEventListener('DOMContentLoaded', () => {
    
//     // Add a slight flicker effect to the Welcome text on load
//     const welcomeText = document.querySelector('.welcome-text');
    
//     if(welcomeText) {
//         let opacity = 0;
//         const flicker = setInterval(() => {
//             opacity = Math.random() > 0.5 ? 1 : 0.8;
//             welcomeText.style.opacity = opacity;
//         }, 50);

//         // Stop flickering after 1 second
//         setTimeout(() => {
//             clearInterval(flicker);
//             welcomeText.style.opacity = 1;
//         }, 800);
//     }

//     // Optional: Add current date to the system status
//     const dateElement = document.createElement('div');
//     const now = new Date();
//     // Format: [DATE: YYYY-MM-DD]
//     // You can append this to the system status block if you want dynamic dates
    
//     // Console easter egg
//     console.log(
//         "%c SYSTEM ONLINE %c Welcome to Debanga's Portfolio ",
//         "background: #00FF41; color: #000000; font-weight: bold; padding: 4px;",
//         "background: #333; color: #00FF41; padding: 4px;"
//     );
// });


document.addEventListener('DOMContentLoaded', () => {
    
    /* -------------------------------------------------------------------------- */
    /* INITIALIZATION                               */
    /* -------------------------------------------------------------------------- */

    // Console Easter Egg
    console.log(
        "%c SYSTEM ONLINE %c Welcome to Debanga's Portfolio ",
        "background: #00FF41; color: #000000; font-weight: bold; padding: 4px;",
        "background: #333; color: #00FF41; padding: 4px;"
    );

    initBootSequence();
    initSystemStatus();
    initButtons();

    /* -------------------------------------------------------------------------- */
    /* FUNCTIONS                                 */
    /* -------------------------------------------------------------------------- */

    /**
     * Simulates a CRT monitor "boot up" flicker effect on the main container
     */
    function initBootSequence() {
        const body = document.body;
        let flickerCount = 0;
        
        // Initial state
        body.style.opacity = '0';
        
        const flickerInterval = setInterval(() => {
            // Random opacity between 0.8 and 1
            const randomOpacity = (Math.random() * (1 - 0.8) + 0.8).toFixed(2);
            body.style.opacity = randomOpacity;
            flickerCount++;

            // Stop flickering after ~600ms
            if (flickerCount > 12) {
                clearInterval(flickerInterval);
                body.style.opacity = '1';
            }
        }, 50);
    }

    /**
     * Updates the System Status block with real-time data
     */
    function initSystemStatus() {
        const statusBlock = document.querySelector('.text-terminal-dim.text-right, .text-terminal-dim.text-left');
        
        if (statusBlock) {
            // Keep the static text but prepare to append time
            const staticInfo = `
                [SYSTEM STATUS: ONLINE]<br>
                [VER: 2.0.24-STABLE]<br>
                [ACADEMIC YEAR: 2023-2027]<br>
                [LOC: ASSAM, IN]
            `;
            
            // Update time every second
            setInterval(() => {
                const now = new Date();
                const timeString = now.toLocaleTimeString('en-US', { 
                    hour12: true, 
                    hour: '2-digit', 
                    minute: '2-digit', 
                    second: '2-digit' 
                });
                
                statusBlock.innerHTML = `${staticInfo}<br>[TIME: ${timeString}]`;
            }, 1000);
        }
    }

    /**
     * Adds interactivity to the "command" buttons
     */
    function initButtons() {
        // Handle ./contact_me.sh
        const contactBtn = document.querySelector('button:nth-child(1)'); // First button
        if (contactBtn) {
            contactBtn.addEventListener('click', () => {
                simulateCommandExecution('./contact_me.sh', () => {
                    window.location.href = "mailto:debangadutta50@gmail.com";
                });
            });
        }

        // Handle ./book_meeting.py
        const meetingBtn = document.querySelector('button:nth-child(2)'); // Second button
        if (meetingBtn) {
            meetingBtn.addEventListener('click', () => {
                simulateCommandExecution('./book_meeting.py', () => {
                    alert("Module 'calendly' not found. Please contact via email.");
                    // OR: window.open('https://calendly.com/your-link', '_blank');
                });
            });
        }
    }

    /**
     * Helper to simulate a command running before action
     */
    function simulateCommandExecution(commandName, callback) {
        const originalText = commandName;
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes(commandName));
        
        if (!btn) return;

        // Visual feedback state
        btn.innerHTML = `<span class="animate-pulse">EXECUTING...</span>`;
        btn.classList.add('bg-terminal-accent', 'text-terminal-bg');
        
        setTimeout(() => {
            // Restore state
            if (commandName.includes('sh')) {
                btn.textContent = './contact_me.sh';
            } else {
                btn.textContent = './book_meeting.py';
            }
            btn.classList.remove('bg-terminal-accent', 'text-terminal-bg');
            
            // Run the actual action
            callback();
        }, 800);
    }
});

