    // â”€â”€ DATABASE & GLOBAL APP STATE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    
    // Seed database for 50 Largest US agencies
    const DEPARTMENTS = [
      { name: "University of Chicago Police Department", loc: "Hyde Park, Chicago, IL", type: "University Police", icon: "ðŸŽ“" },
      { name: "Chicago Police Department", loc: "Chicago, IL", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Chicago Fire Department", loc: "Chicago, IL", type: "Fire", icon: "ðŸ”¥" },
      { name: "Cook County Sheriff", loc: "Cook County, IL", type: "Sheriff", icon: "â­" },
      { name: "Illinois State Police", loc: "Illinois", type: "State Police", icon: "ðŸ›¡ï¸" },
      { name: "Chicago EMS", loc: "Chicago, IL", type: "EMS", icon: "ðŸš‘" },
      { name: "Detroit Police Department", loc: "Detroit, MI", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Detroit Fire Department", loc: "Detroit, MI", type: "Fire", icon: "ðŸ”¥" },
      { name: "New York City Police Department", loc: "New York, NY", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Los Angeles Police Department", loc: "Los Angeles, CA", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Houston Police Department", loc: "Houston, TX", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Northwestern University Police", loc: "Evanston, IL", type: "University Police", icon: "ðŸŽ“" },
      { name: "Philadelphia Police Department", loc: "Philadelphia, PA", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Phoenix Police Department", loc: "Phoenix, AZ", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "San Antonio Police Department", loc: "San Antonio, TX", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "San Diego Police Department", loc: "San Diego, CA", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Dallas Police Department", loc: "Dallas, TX", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "San Jose Police Department", loc: "San Jose, CA", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Austin Police Department", loc: "Austin, TX", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Jacksonville Sheriff's Office", loc: "Jacksonville, FL", type: "Sheriff", icon: "â­" },
      { name: "San Francisco Police Department", loc: "San Francisco, CA", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Indianapolis Metropolitan Police", loc: "Indianapolis, IN", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Columbus Division of Police", loc: "Columbus, OH", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Fort Worth Police Department", loc: "Fort Worth, TX", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Charlotte-Mecklenburg Police", loc: "Charlotte, NC", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Seattle Police Department", loc: "Seattle, WA", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Denver Police Department", loc: "Denver, CO", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "El Paso Police Department", loc: "El Paso, TX", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Boston Police Department", loc: "Boston, MA", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Las Vegas Metropolitan Police", loc: "Las Vegas, NV", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Baltimore Police Department", loc: "Baltimore, MD", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Oklahoma City Police", loc: "Oklahoma City, OK", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Portland Police Bureau", loc: "Portland, OR", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Memphis Police Department", loc: "Memphis, TN", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Washington Metropolitan Police", loc: "Washington, DC", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Miami Police Department", loc: "Miami, FL", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Atlanta Police Department", loc: "Atlanta, GA", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Cleveland Division of Police", loc: "Cleveland, OH", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Kansas City Police", loc: "Kansas City, MO", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Milwaukee Police Department", loc: "Milwaukee, WI", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Nashville Metropolitan Police", loc: "Nashville, TN", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Tucson Police Department", loc: "Tucson, AZ", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Albuquerque Police", loc: "Albuquerque, NM", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Minneapolis Police", loc: "Minneapolis, MN", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "St. Louis Metropolitan Police", loc: "St. Louis, MO", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Pittsburgh Bureau of Police", loc: "Pittsburgh, PA", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Cincinnati Police Department", loc: "Cincinnati, OH", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Honolulu Police Department", loc: "Honolulu, HI", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "New Orleans Police", loc: "New Orleans, LA", type: "Police", icon: "ðŸ›¡ï¸" },
      { name: "Tampa Police Department", loc: "Tampa, FL", type: "Police", icon: "ðŸ›¡ï¸" }
    ];

    // Seed shift watch schedules based on role
    const SHIFT_TEMPLATES = {
      Patrol: [
        { id: "P1", name: "Day watch (0700-1530)", times: "07:00-15:30", hours: 8.5 },
        { id: "P2", name: "Day watch (0800-1630)", times: "08:00-16:30", hours: 8.5 },
        { id: "P3", name: "Afternoon watch (1500-2330)", times: "15:00-23:30", hours: 8.5 },
        { id: "P4", name: "Afternoon watch (1600-0030)", times: "16:00-00:30", hours: 8.5 },
        { id: "P5", name: "Midnight watch (2300-0730)", times: "23:00-07:30", hours: 8.5 },
        { id: "P6", name: "Midnight watch (0000-0830)", times: "00:00-08:30", hours: 8.5 },
        { id: "P7", name: "10-Hour Watch (4-on/3-off)", times: "Variable 10hr", hours: 10.0 }
      ],
      Detective: [
        { id: "D1", name: "Day watch (0800-1630)", times: "08:00-16:30", hours: 8.5 },
        { id: "D2", name: "Afternoon watch (1600-0030)", times: "16:00-00:30", hours: 8.5 },
        { id: "D3", name: "10-Hour Watch (variable area)", times: "Variable 10hr", hours: 10.0 },
        { id: "D4", name: "Midnight Pilot (homicide tag)", times: "23:00-07:30", hours: 8.5, pilot: true }
      ],
      Supervisor: [
        { id: "S1", name: "Day watch (0700-1530)", times: "07:00-15:30", hours: 8.5 },
        { id: "S2", name: "Afternoon watch (1500-2330)", times: "15:00-23:30", hours: 8.5 },
        { id: "S3", name: "Midnight watch (2300-0730)", times: "23:00-07:30", hours: 8.5 },
        { id: "S4", name: "10-Hour Watch", times: "Variable 10hr", hours: 10.0 }
      ],
      Specialty: [
        { id: "SP1", name: "Variable watch", times: "Variable", hours: 8.5 },
        { id: "SP2", name: "10-Hour regular watch", times: "Variable 10hr", hours: 10.0 },
        { id: "SP3", name: "12-Hour Surge shift", times: "Variable 12hr", hours: 12.0 }
      ]
    };

    // Seed saved contacts
    const CONTACTS = [
      { id: "c1", name: "Mom", label: "Family", note: "Can do school pickups and sports", relationship: "mother" },
      { id: "c2", name: "Coach Williams", label: "Coach", note: "Marcus's baseball coach", relationship: "coach" },
      { id: "c3", name: "James", label: "Neighbor", note: "Has helped before &bull; drives", relationship: "neighbor" }
    ];

    // Seed Positive-only Uplift stories
    const UPLIFT_STORIES = [
      { id: 1, category: "Community", title: "Englewood block party thanking beat officers", body: "Englewood block clubs hosted a surprise street cookout to thank 7th District beat officers. Over 100 residents came out to grill, present appreciation cards, and celebrate the local neighborhood team.", likes: 24, liked: false, author: "Sgt. Morris", isVideo: false },
      { id: 2, category: "Accomplishments", title: "Officer Reyes makes detective after 8 years â€” district send-off", body: "After eight dedicated years patrolling the Austin District, Officer Reyes was promoted to Detective. Her entire shift gathered for a ceremonial walkout, showering her with confetti and congratulations.", likes: 42, liked: false, author: "Cmdr. Davis", isVideo: false },
      { id: 3, category: "Good deeds", title: "Officer Webb's free Saturday boxing gym celebrates 9 years", body: "Officer Webb has spent every Saturday morning for the last 9 years teaching free boxing classes to youth in Garfield Park. He has mentored over 300 kids, funding the gear out of his own pocket and local donations.", likes: 89, liked: false, author: "Det. Johnson", isVideo: false },
      { id: 4, category: "Community", title: "UCPD + South Side youth program summer basketball league kicks off", body: "The University of Chicago Police Department and local youth leadership organizations launched their annual Summer Hoops League. Officers and teens play side-by-side at the Midway Plaisance courts to build positive bridges.", likes: 31, liked: false, author: "Officer Rivera", isVideo: false },
      { id: 5, category: "Retirement", title: "Sgt. Morris retires after 31 years â€” precinct walkout", body: "Sgt. Morris completed his final watch today at the 1st District. Three generations of police officers and dozens of local business owners lined the street for his final precinct walkout to celebrate his 31-year CPD career.", likes: 112, liked: false, author: "Sgt. O'Connor", isVideo: true },
      { id: 6, category: "Accomplishments", title: "Det. Johnson wins superintendent's award â€” nominated by 12 residents", body: "Detective Johnson was awarded the CPD Medal of Honor after being nominated by twelve separate community residents for his compassionate handling and prompt resolution of neighborhood residential burglaries.", likes: 53, liked: false, author: "Lt. Vance", isVideo: false }
    ];

    // Level 2 Mock Playbook Data
    const L2_MOCK_PLAYBOOK = [
      {
        id: "01",
        title: "Brain Profile",
        content: `
          <h3 class="font-display font-bold text-lg text-navy mb-2">First Responder Performance Report</h3>
          <p class="text-sm text-grayText-primary mb-4"><strong>Executive Summary:</strong> Your qEEG shows a highly trained, rapid-response visual system operating under an accumulating sleep debt constraint. Your primary limitation is posterior alpha decay (Z = -2.2) restricting your recovery bandwidth.</p>
          
          <h4 class="font-bold text-sm text-navy uppercase tracking-wider mb-2">Tactical Assets</h4>
          <div class="p-3 bg-white border border-surface-border rounded-xl shadow-sm mb-4 text-xs">
            <div class="flex justify-between items-center border-b pb-2 mb-2"><strong class="text-navy">Rapid Visual Search</strong><span class="text-brandGreen-text">High efficiency</span></div>
            <p class="text-grayText-secondary">Above-average visual-spatial processing speed. Allows for rapid scene assessment and threat detection upon arrival.</p>
          </div>

          <h4 class="font-bold text-sm text-navy uppercase tracking-wider mb-2">Vulnerabilities</h4>
          <div class="p-3 bg-white border border-surface-border rounded-xl shadow-sm mb-4 text-xs">
            <div class="flex justify-between items-center border-b pb-2 mb-2"><strong class="text-navy">Cortical Burn-Rate</strong><span class="text-brandCoral-text text-coral">Z = -2.2</span></div>
            <p class="text-grayText-secondary">Your system stays locked in active beta too long after a call clears. The delayed downshift causes cumulative system degradation over consecutive shifts.</p>
          </div>

          <div class="bg-slate-100 border-l-4 border-coral p-3 rounded-r-xl text-xs italic text-grayText-secondary">
            <strong>Target:</strong> We will train your alpha rebound speed using 10 Hz protocols to cut your post-incident recovery time in half within 30 days.
          </div>
        `
      },
      {
        id: "02",
        title: "Shift Day Protocol",
        content: `
          <h3 class="font-display font-bold text-lg text-navy mb-2">Daily Operations (Rotating Shift)</h3>
          <p class="text-sm text-grayText-primary mb-4">Because you rotate between days and nights, your circadian anchor must shift dynamically. Your protocol focuses on rigid mid-shift resets to offset the Z=-2.2 alpha deficit.</p>
          
          <h4 class="font-bold text-sm text-navy uppercase tracking-wider mb-2">Pre-Shift (T-Minus 90)</h4>
          <ul class="list-disc pl-5 space-y-1 text-xs text-grayText-secondary mb-4">
            <li>Review Daily Ops Brief to set the Required Multiplier.</li>
            <li>Run 40 Hz Gamma Focus (10 min) en route to the station.</li>
            <li>Hydrate 500ml before roll call.</li>
          </ul>

          <h4 class="font-bold text-sm text-navy uppercase tracking-wider mb-2">Mid-Shift Reset (Hour 4)</h4>
          <ul class="list-disc pl-5 space-y-1 text-xs text-grayText-secondary mb-4">
            <li>Execute the "5th Inning Rule" reset in the patrol car.</li>
            <li>Box Breathing (4 cycles).</li>
            <li>Close eyes, 5 min, no radio (if partner covers).</li>
          </ul>

          <h4 class="font-bold text-sm text-navy uppercase tracking-wider mb-2">End-of-Shift / Post-Shift</h4>
          <ul class="list-disc pl-5 space-y-1 text-xs text-grayText-secondary mb-4">
            <li>Run 10 Hz Alpha Recovery (15 min) in the lot before driving home.</li>
            <li>Do not review reports or bodycam footage at home.</li>
          </ul>
        `
      },
      {
        content_fixed: `
          <h3 class="font-display font-bold text-lg text-navy mb-2">Daily Operations (Fixed Shift)</h3>
          <p class="text-sm text-grayText-primary mb-4">Because you maintain a stable circadian rhythm, your protocol focuses on maximizing your performance peak during active duty hours and accelerating recovery post-shift.</p>
          
          <h4 class="font-bold text-sm text-navy uppercase tracking-wider mb-2">Pre-Shift (T-Minus 90)</h4>
          <ul class="list-disc pl-5 space-y-1 text-xs text-grayText-secondary mb-4">
            <li>Review Daily Ops Brief to set the Required Multiplier.</li>
            <li>Run 40 Hz Gamma Focus (10 min) en route to the station.</li>
          </ul>

          <h4 class="font-bold text-sm text-navy uppercase tracking-wider mb-2">Mid-Shift Reset (Hour 4)</h4>
          <ul class="list-disc pl-5 space-y-1 text-xs text-grayText-secondary mb-4">
            <li>Box Breathing (4 cycles).</li>
          </ul>

          <h4 class="font-bold text-sm text-navy uppercase tracking-wider mb-2">End-of-Shift / Post-Shift</h4>
          <ul class="list-disc pl-5 space-y-1 text-xs text-grayText-secondary mb-4">
            <li>Run 10 Hz Alpha Recovery (15 min) in the lot before driving home.</li>
          </ul>
        `,
        id: "03",
        title: "Call Management",
        content: `
          <h3 class="font-display font-bold text-lg text-navy mb-2">Acute Performance & Recovery</h3>
          <p class="text-sm text-grayText-primary mb-4">Your beta regulation indicates you spike perfectly into operational mode during critical incidents, but you fail to automatically shed that load when the scene clears.</p>
          
          <h4 class="font-bold text-sm text-navy uppercase tracking-wider mb-2">Pre-Call Priming</h4>
          <p class="text-xs text-grayText-secondary mb-4">If you have >3 minutes before arrival (e.g. driving to a barricade or serious injury accident), run 4 cycles of Tactical Box Breathing to prevent premature beta spiking. Arrive calculating, not reacting.</p>

          <h4 class="font-bold text-sm text-navy uppercase tracking-wider mb-2">Processing Lag</h4>
          <p class="text-xs text-grayText-secondary mb-4">If you feel hesitation during dynamic use-of-force decisions, this is <strong>Processing Lag</strong>. Your frontal cortex completed the read, but the integration system is buffering. Trust your first read. You can trigger the Processing Lag prompt on the home screen if this persists post-call.</p>

          <div class="bg-slate-100 border-l-4 border-coral p-3 rounded-r-xl text-xs italic text-grayText-secondary">
            <strong>Post-Incident:</strong> Within 30 minutes of scene resolution, initiate a physical system reset (cold water exposure or 40 Hz shift) to break the adrenaline loop.
          </div>
        `
      },
      {
        id: "04",
        title: "Multi-Day Deployment",
        content: `
          <h3 class="font-display font-bold text-lg text-navy mb-2">Cumulative Fatigue Management</h3>
          <p class="text-sm text-grayText-primary mb-4">Your Level 1 data shows a heavy 94-hour OT load. Consecutive shifts combined with your Z=-2.2 posterior alpha deficit create a high risk for cognitive failure by Day 3.</p>
          
          <h4 class="font-bold text-sm text-navy uppercase tracking-wider mb-2">Day 1: Set Baseline</h4>
          <p class="text-xs text-grayText-secondary mb-4">Full operational capacity. Execute standard protocols.</p>

          <h4 class="font-bold text-sm text-navy uppercase tracking-wider mb-2">Day 2: Targeted Recovery</h4>
          <p class="text-xs text-grayText-secondary mb-4">Mandatory 15-minute 10 Hz alpha entrainment before leaving the station. No discretionary OT. Prioritize protein synthesis in the evening meal.</p>

          <h4 class="font-bold text-sm text-navy uppercase tracking-wider mb-2">Day 3+: Cognitive Triage</h4>
          <p class="text-xs text-grayText-secondary mb-4">Your visual-spatial processing speed will be compromised. Compensate by slowing down your physical approach to scenes. Request backup earlier. Defer low-priority complex reporting until after a sleep cycle.</p>
        `
      },
      {
        id: "05",
        title: "Occupational Life",
        content_family: `
          <h3 class="font-display font-bold text-lg text-navy mb-2">Family Operator Profile</h3>
          <p class="text-sm text-grayText-primary mb-4">The transition from high-beta operational readiness to calm family presence requires a specific neurological bridge. Your brain map indicates this transition currently takes you 45+ minutes.</p>
          
          <h4 class="font-bold text-sm text-navy uppercase tracking-wider mb-2">Commute De-escalation</h4>
          <p class="text-xs text-grayText-secondary mb-4">The drive home is not free time; it is transition time. Run the 10 Hz isochronic tone for the final 15 minutes of your commute. No phone calls, no news radio.</p>

          <h4 class="font-bold text-sm text-navy uppercase tracking-wider mb-2">Family Engagement Timing</h4>
          <p class="text-xs text-grayText-secondary mb-4">Do not attempt deep family engagement immediately upon walking in the door. Your system requires a 20-minute buffer to shed the operational load.</p>

          <h4 class="font-bold text-sm text-navy uppercase tracking-wider mb-2">Secondary Employment Load</h4>
          <p class="text-xs text-grayText-secondary mb-4">Before accepting additional detail or secondary work, assess your current Zone. If operating in the Yellow or Red zone, secondary employment is a critical risk to your primary cognitive capacity. Prioritize system maintenance over additional load.</p>

          <div class="bg-white border border-surface-border rounded-xl p-4 shadow-sm mt-4">
            <h4 class="font-bold text-navy uppercase tracking-wider text-[10px] mb-2">Family Translator</h4>
            <p class="text-xs text-grayText-primary italic mb-3">Share this exact message with your partner to explain the protocol:</p>
            <div id="family-translator-text" class="bg-slate-50 p-3 rounded border text-[11px] text-grayText-secondary font-mono mb-3">"After a shift, my brain is in a different mode than it was when I left. This is a neurological transition that takes time â€” usually 20 to 40 minutes of quiet before I can be fully present. The research behind my performance program explains this. If I seem distant when I walk in, give me that window. I will come to you when I am back."</div>
            <button onclick="shareFamilyTranslator()" class="w-full py-2 bg-navy text-white text-xs font-bold rounded-lg uppercase tracking-wider">Share Text</button>
          </div>
        `,
        content_solo: `
          <h3 class="font-display font-bold text-lg text-navy mb-2">Solo Operator Profile</h3>
          <p class="text-sm text-grayText-primary mb-4">The transition from high-beta operational readiness to personal time requires an active shedding of accumulated load. Without family dynamics to pace your transition, you must deliberately construct your own reset window.</p>
          
          <h4 class="font-bold text-sm text-navy uppercase tracking-wider mb-2">Sensor-Driven Recovery</h4>
          <p class="text-xs text-grayText-secondary mb-4">Incorporate tactile and auditory grounding immediately post-shift. Utilize the 10 Hz Isochronic protocol combined with cold water exposure or heavy physical exercise to break the adrenaline loop before entering your residence.</p>

          <h4 class="font-bold text-sm text-navy uppercase tracking-wider mb-2">Independent Transition Rituals</h4>
          <p class="text-xs text-grayText-secondary mb-4">Establish a strict threshold protocol. Leave operational gear (including radios and duty phone) out of your primary relaxation space. The first 30 minutes at home must be zero-input: no news, no social media, no operational communication.</p>

          <h4 class="font-bold text-sm text-navy uppercase tracking-wider mb-2">Secondary Employment Load</h4>
          <p class="text-xs text-grayText-secondary mb-4">Before accepting additional detail or secondary work, assess your current Zone. If operating in the Yellow or Red zone, secondary employment is a critical risk to your primary cognitive capacity. Prioritize system maintenance over additional load.</p>
        `
      },
      {
        id: "06",
        title: "Auditory Entrainment",
        content: `
          <h3 class="font-display font-bold text-lg text-navy mb-2">Frequency Protocols</h3>
          <p class="text-sm text-grayText-primary mb-4">These auditory protocols are specifically calibrated to train your cortical arousal network. Use headphones for all isochronic and binaural sessions.</p>
          
          <div class="space-y-4">
            <div class="p-3 bg-white border border-surface-border rounded-xl shadow-sm">
              <strong class="text-navy text-sm block mb-1">10 Hz Alpha: System Reset</strong>
              <p class="text-xs text-grayText-secondary mb-2">Primary intervention for your Z=-2.2 deficit. Raises posterior alpha power and reduces load accumulation.</p>
              <div class="text-[10px] uppercase font-bold text-brandPurple-text">Usage: 15 min post-shift</div>
            </div>

            <div class="p-3 bg-white border border-surface-border rounded-xl shadow-sm">
              <strong class="text-navy text-sm block mb-1">40 Hz Gamma: Focus Shift</strong>
              <p class="text-xs text-grayText-secondary mb-2">Frontal optimization for complex pattern recognition and decision speed.</p>
              <div class="text-[10px] uppercase font-bold text-brandPurple-text">Usage: 5 min pre-shift</div>
            </div>

            <div class="p-3 bg-white border border-surface-border rounded-xl shadow-sm">
              <strong class="text-navy text-sm block mb-1">6 Hz Theta: Pre-Sleep Ramp</strong>
              <p class="text-xs text-grayText-secondary mb-2">Forces the cortical network down from alpha into the sleep state.</p>
              <div class="text-[10px] uppercase font-bold text-brandPurple-text">Usage: 20 min before bed</div>
            </div>
          </div>
        `
      },
      {
        id: "07",
        title: "7-Day Meal Program",
        content: `
          <h3 class="font-display font-bold text-lg text-navy mb-2">Biological Loadout</h3>
          <p class="text-sm text-grayText-primary mb-4">Your nutritional baseline must support constant shift rotation. Timing of inputs is more critical than exact macros.</p>
          
          <h4 class="font-bold text-sm text-navy uppercase tracking-wider mb-2">Daily Minimums</h4>
          <ul class="list-disc pl-5 space-y-1 text-xs text-grayText-secondary mb-4">
            <li>150g Protein (for neurotransmitter synthesis)</li>
            <li>3 Liters Water</li>
            <li>2,000mg EPA/DHA Omega-3s (critical for neuro-inflammation)</li>
            <li>400mg Magnesium Glycinate (taken 1 hr pre-sleep)</li>
          </ul>

          <h4 class="font-bold text-sm text-navy uppercase tracking-wider mb-2">Rotating Shift Logistics</h4>
          <p class="text-xs text-grayText-secondary mb-4"><strong>On Night Shifts:</strong> Invert your intake. Your "morning" pre-shift meal happens at 1800. Do not consume heavy carbohydrates after 0300, as this will spike insulin and crash your frontal lobe function during the most fatigue-heavy portion of the watch.</p>

          <div class="bg-slate-100 border-l-4 border-coral p-3 rounded-r-xl text-xs italic text-grayText-secondary">
            Avoid caffeine within 6 hours of your target sleep window, regardless of what shift you are working.
          </div>
        `
      },
      {
        id: "08",
        title: "Fatigue Warning System",
        content: `
          <h3 class="font-display font-bold text-lg text-navy mb-2">Zone Identifiers</h3>
          <p class="text-sm text-grayText-primary mb-4">Use this self-diagnostic framework to accurately set your Daily Ops Brief input.</p>
          
          <div class="space-y-3">
            <div class="p-3 border-l-4 border-green-500 bg-white rounded-r-xl shadow-sm">
              <strong class="text-navy text-sm block">GREEN: Locked In</strong>
              <p class="text-xs text-grayText-secondary mt-1">Scene reads are fast and automatic. High cognitive reserve. Stay operational and trust your reads.</p>
            </div>
            
            <div class="p-3 border-l-4 border-yellow-500 bg-white rounded-r-xl shadow-sm">
              <strong class="text-navy text-sm block">YELLOW: Early Fade</strong>
              <p class="text-xs text-grayText-secondary mt-1">Slightly slow on assessments. Irritability increasing. Decision quality is declining. Trigger a 2-min box breathing reset at the next break.</p>
            </div>

            <div class="p-3 border-l-4 border-red-500 bg-white rounded-r-xl shadow-sm">
              <strong class="text-navy text-sm block">RED: Depleted</strong>
              <p class="text-xs text-grayText-secondary mt-1">Missing details you normally catch. Reacting instead of assessing. High-stakes decisions are severely compromised. Run the Red Zone Emergency Reset protocol immediately.</p>
            </div>
          </div>
        `
      },
      {
        id: "09",
        title: "Quick Reference Card",
        content: `
          <h3 class="font-display font-bold text-lg text-navy mb-2">Shift Non-Negotiables</h3>
          <p class="text-sm text-grayText-primary mb-4">Screenshot this page. This is your core operational checklist.</p>
          
          <div class="bg-navy text-white p-4 rounded-xl mb-4 shadow-sm">
            <h4 class="font-bold text-sm uppercase tracking-wider text-brandPurple-text mb-1">Your Tactical Asset</h4>
            <p class="text-xs mb-3">Rapid Visual Search (Fast scene processing)</p>
            
            <h4 class="font-bold text-sm uppercase tracking-wider text-brandPurple-text mb-1">Your Primary Vulnerability</h4>
            <p class="text-xs mb-3">Cortical Burn-Rate (Post-incident load retention)</p>

            <h4 class="font-bold text-sm uppercase tracking-wider text-brandPurple-text mb-1">The 5th-Inning Rule</h4>
            <p class="text-xs">Hour 4 of every shift requires a mandatory 5-minute visual and auditory system disconnect.</p>
          </div>

          <h4 class="font-bold text-sm text-navy uppercase tracking-wider mb-2">Checklist</h4>
          <ul class="space-y-2 text-xs text-grayText-secondary">
            <li class="flex gap-2 items-start"><i class="ti ti-square"></i> Set Daily Ops Brief status.</li>
            <li class="flex gap-2 items-start"><i class="ti ti-square"></i> Hydrate 500ml pre-roll call.</li>
            <li class="flex gap-2 items-start"><i class="ti ti-square"></i> Hour 4: Tactical Box Breathing reset.</li>
            <li class="flex gap-2 items-start"><i class="ti ti-square"></i> Post-incident: Break adrenaline loop within 30m.</li>
            <li class="flex gap-2 items-start"><i class="ti ti-square"></i> Post-shift: 15min 10 Hz Alpha before family engagement.</li>
          </ul>
        `
      }
    ];

    // Master App State
    let state = {
      user: { email: null, loggedIn: false },
      selectedDept: null,
      role: null,
      watchId: null,
      watchTimes: null,
      watchName: null,
      dayOffGroup: null,
      vacationDays: 14,
      sleepLogged: null,
      streakCount: 30,
      
      dailyOpsBrief: {
        status: 'pending', // 'pending', 'active', 'completed'
        activeMultiplier: null,
        zone: null,
        hazards: []
      },
      
      // Events Calendar
      events: [
        { id: "e1", type: "Court", title: "Court Daley Center - Docket #20349A", date: "2026-06-19", start: "09:00", end: "12:00", loc: "Daley Center" },
        { id: "e2", type: "Family", title: "Marcus's baseball practice", date: "2026-06-19", start: "16:00", end: "17:30", loc: "Lincoln Park" },
        { id: "e3", type: "Detail", title: "Stadium Security Concert", date: "2026-06-13", start: "17:00", end: "22:00", loc: "Soldier Field" }
      ],
      conflictStatus: "Active", // Active, Pending, Resolved (For the Jun 19 Court conflict demo)
      selectedContactId: null,
      supportSMSDraft: "",

      // Overtime tracker state
      overtimeLogs: [
        { id: 1, type: "Voluntary", desc: "Englewood detail", date: "2026-06-10", hours: 6.5, earnings: 437.13, voluntary: true },
        { id: 2, type: "Mandatory", desc: "Stadium detail", date: "2026-06-08", hours: 12.0, earnings: 807.00, voluntary: false }
      ],
      logOtSelectedType: "Voluntary",
      logOtHours: 4.0,

      // Uplift Story Submissions
      upliftFeedFilter: "All",
      upliftStories: [...UPLIFT_STORIES],

      // Waitlist
      waitlistEmail: "",
      waitlistJoined: false,

      // Entrainment Player State
      playerActiveMode: "alpha", // gamma, alpha, theta
      playerStatus: "Idle", // Idle, Playing, Paused
      playerTimeRemaining: 900, // 15:00
      playerProgressWidth: 0,
      audioTimerInterval: null,

      // Meditation Wizard State
      meditationDuration: 3, // 3 or 5 min
      meditationStepIndex: 0,
      meditationTimerRemaining: 180,
      meditationInterval: null,
      meditationIsRunning: false,
      meditationSteps: [
        { title: "Box Breathing", text: "Inhale slowly for 4 seconds, feeling your chest expand.", duration: 60 },
        { title: "Tactical Pause", text: "Hold the air in your lungs for 4 silent seconds. Stay loose.", duration: 60 },
        { title: "Slow Release", text: "Exhale through your mouth for 4 seconds. Let all muscle tension drop.", duration: 60 }
      ],

      // Level 2 Playbook State
      l2_population: null, // "First Responder", "Veteran", "Executive", "Athlete", "Student", "Cognitive Longevity"
      l2_lifeProfile: null, // "Solo Operator", "Family Operator"
      l2_qEEG: {
        posteriorAlphaZ: null,
        posteriorAlphaPeakFreq: null,
        frontalAlphaPeakFreq: null,
        frontalDeltaZ: null,
        betaRegulationZ: null,
        tbiSeverityIndex: null
      }
    };

    // â”€â”€ LOCAL STORAGE PERSISTENCE UTILITIES â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    function saveState() {
      try {
        const stateToSave = { ...state };
        // Clear active intervals/timers before saving to avoid stale references
        stateToSave.audioTimerInterval = null;
        stateToSave.meditationInterval = null;
        stateToSave.playerStatus = 'Idle';
        stateToSave.meditationIsRunning = false;
        
        localStorage.setItem('fr_wellness_app_state_v1', JSON.stringify(stateToSave));
      } catch (e) {
        console.error("Failed to save state to localStorage", e);
      }
    }

    function loadState() {
      try {
        const saved = localStorage.getItem('fr_wellness_app_state_v1');
        if (saved) {
          const loaded = JSON.parse(saved);
          // Merge loaded state back into current state
          Object.assign(state, loaded);
          return true;
        }
      } catch (e) {
        console.error("Failed to load state from localStorage", e);
      }
      return false;
    }

    function syncStateUI() {
      // Sync Dev Panel Info
      syncDevPanelInfo();

      if (state.user && state.user.loggedIn) {
        // If logged in, restore UI selections where appropriate
        if (state.selectedDept) {
          // Temporarily bypass selectDepartment's navigateTo/re-filtering to avoid navigation loop
          const banner = document.getElementById('dept-confirm-banner');
          const nameSpan = document.getElementById('confirm-dept-name');
          const continueBtn = document.getElementById('dept-continue-btn');
          if (banner && nameSpan && continueBtn) {
            nameSpan.textContent = state.selectedDept.name;
            banner.classList.remove('hidden');
            continueBtn.removeAttribute('disabled');
            continueBtn.className = 'w-full py-3 bg-navy text-white text-sm font-semibold rounded-xl hover:bg-navy-hover transition-colors shadow-md';
          }
        }
        if (state.role) {
          selectRole(state.role);
          if (state.watchId) {
            const template = (SHIFT_TEMPLATES[state.role] || []).find(t => t.id === state.watchId);
            if (template) selectWatch(template);
          }
          if (state.dayOffGroup) {
            selectDayOffGroup(state.dayOffGroup);
          }
          if (state.vacationDays !== undefined) {
            const display = document.getElementById('vacation-days-display');
            if (display) display.textContent = state.vacationDays;
          }
        }

        // Home Screen conflict and calendar
        updateHomeConflictCard();
        renderCalendar();
        renderConflictList();

        // Overtime tracker
        renderOtModule();

        // Sleep check-in synchronization if previously logged
        if (state.sleepLogged) {
          const sleepBanner = document.getElementById('home-sleep-banner');
          const sleepBadgeText = document.getElementById('home-sleep-badge-text');
          const labels = {
            '3': '3 hrs or less â€” critical deficit',
            '4': '4â€“5 hrs â€” below minimum line',
            '6': '6â€“7 hrs â€” near optimal',
            '8': '8+ hrs â€” full recovery optimal'
          };
          if (sleepBanner && sleepBadgeText) {
            sleepBadgeText.innerHTML = `Logged Sleep: <strong class="text-white">${labels[state.sleepLogged]}</strong>`;
            sleepBanner.className = "text-white p-3 rounded-xl flex items-center justify-between text-xs cursor-pointer transition-colors shadow-sm " + (
              state.sleepLogged === '3' ? 'bg-red-700 hover:bg-red-800' :
              state.sleepLogged === '4' ? 'bg-amber-600 hover:bg-amber-700' :
              state.sleepLogged === '6' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-green-700 hover:bg-green-800'
            );
          }

          const homeRecosSec = document.getElementById('home-recos-section');
          const homeRecosList = document.getElementById('home-recos-list');
          if (homeRecosSec && homeRecosList) {
            homeRecosList.innerHTML = '';
            const recos = SLEEP_RECO_LANES[state.sleepLogged] || [];
            recos.slice(0, 2).forEach(item => {
              const d = document.createElement('div');
              d.className = `p-3 border rounded-xl text-xs flex gap-2.5 ${item.bg}`;
              d.innerHTML = `
                <i class="ti ${item.icon} text-sm flex-shrink-0 mt-0.5"></i>
                <div>
                  <span class="block font-bold text-[9px] uppercase tracking-wider">${item.lane}</span>
                  <span>${item.body}</span>
                </div>
              `;
              homeRecosList.appendChild(d);
            });
            homeRecosSec.classList.remove('hidden');
          }

          const welSync = document.getElementById('wellness-sleep-sync-alert');
          const welSyncText = document.getElementById('wellness-sleep-sync-text');
          const welRecos = document.getElementById('wellness-recos');
          if (welSync && welSyncText && welRecos) {
            welSync.className = "bg-brandGreen-bg border border-green-200 rounded-xl p-3 text-xs text-brandGreen-text flex items-center gap-2";
            welSyncText.textContent = `Wellness guidance active: Calibrated for your ${state.sleepLogged}h Sleep Log.`;
            welRecos.innerHTML = '';
            const recos = SLEEP_RECO_LANES[state.sleepLogged] || [];
            recos.forEach(item => {
              const d = document.createElement('div');
              d.className = `p-3 border rounded-xl text-xs flex gap-2.5 ${item.bg}`;
              d.innerHTML = `
                <i class="ti ${item.icon} text-sm flex-shrink-0 mt-0.5"></i>
                <div>
                  <span class="block font-bold text-[9px] uppercase tracking-wider">${item.lane}</span>
                  <span>${item.body}</span>
                </div>
              `;
              welRecos.appendChild(d);
            });
          }
        }

        // Waitlist Status Layout on Screen 16
        if (state.waitlistJoined) {
          const card = document.getElementById('waitlist-card-box');
          if (card) {
            card.innerHTML = `
              <div class="text-center py-4 space-y-2 text-brandGreen-text">
                <i class="ti ti-circle-check text-2xl"></i>
                <h4 class="font-bold text-sm text-navy">Waitlist Joined Successfully</h4>
                <p class="text-[11px] text-grayText-secondary">
                  We've registered <span class="font-semibold">${state.waitlistEmail}</span> for the Chicago clinical referral waitlist. Check email for details.
                </p>
              </div>
            `;
          }
        }

        navigateTo('screen-home');
      } else {
        navigateTo('screen-login');
      }
    }

    function resetDemoState() {
      if (confirm("Are you sure you want to reset the app state to defaults? This will clear all local storage data.")) {
        localStorage.removeItem('fr_wellness_app_state_v1');
        window.location.reload();
      }
    }

    // â”€â”€ qEEG BRAIN MAP SIMULATOR â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    function updateBrainVisualizer() {
      const stress = parseInt(document.getElementById('slider-stress').value);
      const fatigue = parseInt(document.getElementById('slider-fatigue').value);
      
      document.getElementById('slider-stress-val').textContent = stress + "%";
      document.getElementById('slider-fatigue-val').textContent = fatigue + "%";
      
      const frontal = document.getElementById('brain-frontal');
      const tempLeft = document.getElementById('brain-temporal-left');
      const tempRight = document.getElementById('brain-temporal-right');
      const occipital = document.getElementById('brain-occipital');
      const diagnostic = document.getElementById('brain-diagnostic-text');
      
      if (!frontal || !tempLeft || !tempRight || !occipital || !diagnostic) return;
      
      function getColor(val) {
        if (val <= 35) return '#22c55e'; // green
        if (val <= 70) return '#f59e0b'; // amber
        return '#ef4444'; // red
      }
      
      const frontalVal = Math.round((stress * 0.7) + (fatigue * 0.3));
      frontal.style.fill = getColor(frontalVal);
      tempLeft.style.fill = getColor(stress);
      tempRight.style.fill = getColor(stress);
      occipital.style.fill = getColor(fatigue);
      
      let feedback = "";
      if (stress > 70 && fatigue > 70) {
        feedback = "<b>Frontal and Occipital overload:</b> High Beta arousal combined with severe occipital alpha decay. High risk of decision fatigue and micro-sleep events. Recommended: Immediate 10 Hz alpha wind-down (15 mins) and sleep protocol.";
      } else if (stress > 70) {
        feedback = "<b>Elevated temporal stress:</b> High beta wave spikes in bilateral temporal regions. High sympathetic arousal. Recommended: 3-min Tactical Box Breathing reset followed by 10 Hz alpha entrainment.";
      } else if (fatigue > 70) {
        feedback = "<b>Severe neural fatigue:</b> Occipital lobe shows advanced alpha power dampening. High sleep pressure detected. Recommended: Post-shift 6 Hz theta audio loop (20 mins) to facilitate deep rest transition.";
      } else if (stress > 35 || fatigue > 35) {
        feedback = "<b>Moderate cognitive load:</b> Mild frontal beta activity. Occipital recovery cycles stable but sub-optimal. Recommended: Conserve energy, limit high-stress inputs, use 10 Hz alpha audio post-shift.";
      } else {
        feedback = "<b>Optimal resting baseline:</b> Balanced alpha/theta power ratios across all lobes. High cognitive resource capacity. Wide sprint window active.";
      }
      
      diagnostic.innerHTML = feedback;
    }

    // â”€â”€ NAVIGATION MANAGER â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    function navigateTo(screenId) {
      // Hide all screens
      document.querySelectorAll('.screen').forEach(el => {
        el.classList.add('hidden');
        el.classList.remove('flex');
      });

      // Show targeted screen
      const target = document.getElementById(screenId);
      if (target) {
        target.classList.remove('hidden');
        // If login or thank you screen, use flex.
        if (screenId === 'screen-login' || screenId === 'screen-thankyou') {
          target.classList.add('flex');
        }
      }

      // Update dev panel info helper
      const activeText = document.getElementById('dev-active-screen');
      if (activeText) activeText.textContent = screenId;

      // Handle bottom navigation visibility & highlighted active tab
      const botNav = document.getElementById('bottom-navigation-bar');
      const onboardScreens = ['screen-login', 'screen-thankyou', 'screen-department', 'screen-shift', 'screen-sync-onboarding', 'screen-confirm', 'screen-l2-profile', 'screen-l2-brainmap', 'screen-l2-playbook'];
      
      if (onboardScreens.includes(screenId)) {
        botNav.classList.add('hidden');
      } else {
        botNav.classList.remove('hidden');
        updateActiveNavHighlight(screenId);
      }

      // Automatically execute screen-specific loading/rendering routines
      if (screenId === 'screen-calendar') {
        renderCalendar();
        renderConflictList();
      } else if (screenId === 'screen-ot') {
        renderOtModule();
      } else if (screenId === 'screen-uplift') {
        renderUpliftFeed();
      } else if (screenId === 'screen-wellness-engine') {
        renderWellnessEngine();
      } else if (screenId === 'screen-support-circle') {
        initSupportCircleWizard();
      } else if (screenId === 'screen-level2') {
        // Initialize brain visualizer on page enter
        setTimeout(updateBrainVisualizer, 100);
      }
    }

    function updateActiveNavHighlight(screenId) {
      document.querySelectorAll('.nav-item').forEach(el => {
        el.classList.remove('text-navy');
        el.classList.add('text-grayText-secondary');
      });

      let targetNavId = null;
      if (screenId === 'screen-home') targetNavId = 'nav-home';
      else if (screenId === 'screen-calendar' || screenId === 'screen-conflict-detail') targetNavId = 'nav-calendar';
      else if (screenId === 'screen-wellness' || screenId === 'screen-entrainment' || screenId === 'screen-uplift') targetNavId = 'nav-wellness';
      else if (screenId === 'screen-ot') targetNavId = 'nav-ot';

      if (targetNavId) {
        const navEl = document.getElementById(targetNavId);
        if (navEl) {
          navEl.classList.add('text-navy');
          navEl.classList.remove('text-grayText-secondary');
        }
      }
    }

    // â”€â”€ ONBOARDING FLOW (SCREENS 1-5) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€



