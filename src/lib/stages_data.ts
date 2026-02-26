import { Stage } from './types';

export const stages: Stage[] = [
    {
        id: 1,
        name: 'Problem Reality Stage',
        goal: 'To prove a painful, frequent, and specific problem exists before thinking about solutions.',
        entryCriteria: [
            'You want to build a product',
            'You have at least one vague idea or curiosity'
        ],
        exitCriteria: [
            'ICP is crystal clear',
            'One problem scores ≥18',
            'Real evidence collected',
            'You can explain the problem in one sentence',
            'At least 2 people say: “If you fix this, I want it.”'
        ],
        artifacts: [
            { id: 'icp', name: 'Defined User Profile (ICP)', description: 'Specific role, context, existing tools, success, failure costs.', isMandatory: true, type: 'text' },
            { id: 'problem-statements', name: 'Problem Statements', description: 'At least 10 statements in format: As a [user], I struggle with [task] because [reason]...', isMandatory: true, type: 'text' },
            { id: 'evidence', name: 'Evidence of Pain', description: 'Screenshots, DMs, interview notes proving pain (not opinions).', isMandatory: true, type: 'file' },
            { id: 'scorecard', name: 'Problem Scorecard', description: 'Score (1-5) on Frequency, Intensity, Urgency, Existing Spend, Accessibility. Must be ≥18.', isMandatory: true, type: 'text' }
        ],
        instructions: [
            { title: 'Overview', content: ['Most products die because founders assume problems instead of proving them.', 'No tech skill required here. Do not write code.'] },
            { title: 'ICP Checklist', content: ['Specific role (not "everyone")', 'Environment/context defined', 'Existing tools listed', 'Success/Failure defined'] },
            { title: 'Problem Checklist', content: ['Occurs weekly', 'Causes measurable pain', 'Not solvable by Google search', 'Has workarounds'] }
        ],
        statusSignals: {
            ready: 'People complain without prompting',
            weak: 'Interest but no urgency',
            fail: 'Polite feedback, no emotion'
        }
    },
    {
        id: 2,
        name: 'Solution Framing Stage',
        goal: 'To design a solution blueprint that solves one validated problem without bloat.',
        entryCriteria: [
            'Stage 1 passed (ICP, Problem Score ≥18, Evidence)',
            'At least 2 users asked for a solution'
        ],
        exitCriteria: [
            'One core job defined',
            'Outcome clearly stated',
            'MVP ≤ 5 features',
            'Clear solution boundaries exist',
            'MVP tests at least one 🔥 high-risk assumption'
        ],
        artifacts: [
            { id: 'problem-outcome-map', name: 'Problem → Outcome Map', description: 'Map pain to desired outcome (not features).', isMandatory: true, type: 'text' },
            { id: 'jtbd', name: 'Core Job-To-Be-Done', description: 'Statement: When [situation], I want to [action], so I can [outcome].', isMandatory: true, type: 'text' },
            { id: 'solution-boundary', name: 'Solution Boundary', description: 'List of what the product WILL and WILL NOT do.', isMandatory: true, type: 'text' },
            { id: 'mvp-features', name: 'MVP Feature List', description: 'Brutally small list (1 core action, 3-5 supporting).', isMandatory: true, type: 'text' },
            { id: 'assumptions', name: 'Assumption & Risk List', description: 'List of high specific risks to test.', isMandatory: true, type: 'text' }
        ],
        instructions: [
            { title: 'Core Philosophy', content: ['No coding yet.', 'No UI polish.', 'No feature brainstorming.'] },
            { title: 'Solution Boundary', content: ['Explicitly list what you will NOT build.', 'If something isn’t explicitly allowed -> it’s forbidden.'] }
        ],
        statusSignals: {
            ready: 'MVP feels almost “too small”',
            weak: 'You feel tempted to add more',
            fail: 'You’re proud of the feature list'
        }
    },
    {
        id: 3,
        name: 'Validation Proof Stage',
        goal: 'To obtain proof of demand (commitment) for your framed solution without building the product.',
        entryCriteria: [
            'One validated problem (Stage 1)',
            'One core job defined (Stage 2)',
            'MVP scope ≤ 5 features'
        ],
        exitCriteria: [
            'Real users committed (at least 2 signals)',
            'Problem resonance is clear',
            'Objections are solvable',
            'You feel pressure to build'
        ],
        artifacts: [
            { id: 'validation-asset', name: 'Validation Asset', description: 'Landing page, prototype, or demo video.', isMandatory: true, type: 'link' },
            { id: 'traffic-source', name: 'Traffic Source', description: 'Where you found the users (DMs, communities, etc).', isMandatory: true, type: 'text' },
            { id: 'commitment-signal', name: 'Commitment Signal', description: 'Email signup, pre-payment, or strong "notify me".', isMandatory: true, type: 'text' },
            { id: 'validation-scorecard', name: 'Validation Scorecard', description: 'Score on Clarity, Resonance, Commitment, Urgency.', isMandatory: true, type: 'text' },
            { id: 'go-decision', name: 'Go / No-Go Decision', description: 'Formal decision to proceed or stop.', isMandatory: true, type: 'text' }
        ],
        instructions: [
            { title: 'Goal', content: ['Answer: Is this solution worth building at all?', 'Not opinions. Not compliments. Only commitment signals.'] },
            { title: 'Commitment Signals', content: ['Strong: Email signup with context, Pre-payment, Pricing questions.', 'Weak (Ignore): Likes, "Sounds cool", Silence.'] }
        ],
        statusSignals: {
            ready: 'Users ask “When can I use this?”',
            weak: 'Users say “Nice idea”',
            fail: 'You chase users for feedback'
        }
    },
    {
        id: 4,
        name: 'MVP Construction Stage',
        goal: 'To build and ship a usable MVP that tests the riskiest assumptions with real users.',
        entryCriteria: [
            'Stage 3 validation passed',
            'At least 2 real commitment signals',
            'MVP scope ≤ 5 features',
            'At least one 🔥 assumption identified'
        ],
        exitCriteria: [
            'MVP is live',
            'At least 5 real users used it',
            'Core action completed by users',
            'At least one 🔥 assumption tested',
            'You have real usage data'
        ],
        artifacts: [
            { id: 'mvp-scope-lock', name: 'MVP Scope Lock', description: 'Contract with yourself: Feature list frozen.', isMandatory: true, type: 'text' },
            { id: 'user-flow', name: 'User Flow Map', description: 'Entry -> First Action -> Core Action -> Result.', isMandatory: true, type: 'text' },
            { id: 'build-checklist', name: 'Build Checklist', description: 'Breakdown of atomic build tasks.', isMandatory: true, type: 'text' },
            { id: 'shipped-url', name: 'Shipped MVP URL', description: 'Live link to the product.', isMandatory: true, type: 'link' },
            { id: 'tracking-setup', name: 'Usage Tracking Status', description: 'Confirm tracking of SignUp, CoreAction, DropOff.', isMandatory: true, type: 'text' }
        ],
        instructions: [
            { title: 'Scope Lock', content: ['No new features allowed.', 'No refactoring unless blocking.', 'No UI polish beyond usability.'] },
            { title: 'Ship Fast', content: ['Target build time: 7–21 days max.', 'If longer -> overbuilding.'] }
        ],
        statusSignals: {
            ready: 'Users struggle but still push through',
            weak: 'Users try once and disappear',
            fail: 'You are the only active user'
        }
    },
    {
        id: 5,
        name: 'User Activation Stage',
        goal: 'To ensure users understand the product and complete the core job independently.',
        entryCriteria: [
            'MVP is live',
            'At least 5 real users tried it',
            'Core job technically works',
            'Basic usage tracking exists'
        ],
        exitCriteria: [
            'Activation event defined',
            'Activation rate ≥ 40% (or clearly improving)',
            'Time-to-value < 15 min',
            'Users can activate without guidance',
            'At least 3 users reached activation independently'
        ],
        artifacts: [
            { id: 'activation-event', name: 'Activation Event Definition', description: 'The specific moment a user completes the core job.', isMandatory: true, type: 'text' },
            { id: 'ttv-measurement', name: 'Time-to-Value Measurement', description: 'Time from entry to activation (Benchmark < 15min).', isMandatory: true, type: 'text' },
            { id: 'friction-map', name: 'Friction Map', description: 'Where users drop off or hesitate.', isMandatory: true, type: 'text' },
            { id: 'activation-rate', name: 'Activation Rate Metric', description: 'Activated / Total New Users %.', isMandatory: true, type: 'text' }
        ],
        instructions: [
            { title: 'Philosophy', content: ['Activation is not signup.', 'If users dont reach value fast, nothing else matters.'] },
            { title: 'Optimization', content: ['Allowed: Reduce steps, remove fields, add guidance.', 'Forbidden: New features, major UI redesign.'] }
        ],
        statusSignals: {
            ready: 'Users complete core job on first session',
            weak: 'Users require explanation',
            fail: 'Users sign up but never act'
        }
    },
    {
        id: 6,
        name: 'Revenue Confirmation Stage',
        goal: 'To confirm users perceive real value by exchanging money (proving economic validation).',
        entryCriteria: [
            'Activation rate ≥ 40%',
            'At least 5–10 active users',
            'Core value is clear and repeatable'
        ],
        exitCriteria: [
            'At least 1 real payment received',
            'Conversion rate measured',
            'At least 1 paying user interview done',
            'Clear understanding of why people pay/don\'t pay'
        ],
        artifacts: [
            { id: 'pricing-hypothesis', name: 'Pricing Hypothesis', description: 'We believe users will pay $X because...', isMandatory: true, type: 'text' },
            { id: 'payment-system', name: 'Payment System Live', description: 'Real checkout enabled (Stripe, etc).', isMandatory: true, type: 'text' },
            { id: 'revenue-event', name: 'Revenue Event Definition', description: 'What counts as success (e.g. subscription start).', isMandatory: true, type: 'text' },
            { id: 'conversion-rate', name: 'Conversion Rate', description: 'Payers / Activated Users %.', isMandatory: true, type: 'text' },
            { id: 'payer-feedback', name: 'Value Feedback', description: 'Notes from paying user interview.', isMandatory: true, type: 'text' }
        ],
        instructions: [
            { title: 'Real Money Only', content: ['No fake paywalls.', 'No donation buttons.', 'If money doesnt move, truth doesnt appear.'] },
            { title: 'Diagnosis', content: ['High usage but no pay = Weak urgency.', 'Payment hesitation = Pricing unclear.'] }
        ],
        statusSignals: {
            ready: 'Users pay without negotiation',
            weak: 'Users ask for discounts',
            fail: 'Users say “Let me try more first”'
        }
    },
    {
        id: 7,
        name: 'Growth & Retention Stage',
        goal: 'To build a repeatable user acquisition channel and a retention system.',
        entryCriteria: [
            'At least 1 real paying user',
            'Clear activation event',
            'Core job validated',
            'Pricing tested'
        ],
        exitCriteria: [
            'One growth channel producing users weekly',
            'Activation stable',
            'Retention measurable',
            'At least 4 weeks of data collected',
            'Clear understanding of churn reasons'
        ],
        artifacts: [
            { id: 'growth-channel', name: 'Primary Growth Channel', description: 'One channel (e.g. SEO, Cold Outreach).', isMandatory: true, type: 'text' },
            { id: 'funnel-metrics', name: 'Acquisition Funnel Metrics', description: 'Visitor -> Signup -> Activated -> Paid.', isMandatory: true, type: 'text' },
            { id: 'retention-metrics', name: 'Retention Metrics', description: 'Cohort retention or simple return rate.', isMandatory: true, type: 'text' },
            { id: 'churn-diagnosis', name: 'Churn Diagnosis', description: 'Reasons why users leave.', isMandatory: true, type: 'text' },
            { id: 'growth-dashboard', name: 'Weekly Growth Dashboard', description: 'Link to sheet/dashboard tracking weekly stats.', isMandatory: true, type: 'link' }
        ],
        instructions: [
            { title: 'Focus', content: ['Pick ONE channel.', 'Growth without retention is looking water into a bucket with holes.'] },
            { title: 'Optimization', content: ['Allowed: Improve onboarding, clarify messaging.', 'Forbidden: New unrelated features, big pivots.'] }
        ],
        statusSignals: {
            ready: 'Users return without reminders',
            weak: 'You must push constantly',
            fail: 'Users use once and disappear'
        }
    },
    {
        id: 8,
        name: 'Decision Stage',
        goal: 'To make a clear, data-driven decision (Scale, Optimize, Pivot, or Kill) based on real evidence.',
        entryCriteria: [
            'At least 4 weeks of real usage data',
            'At least 1 paying user',
            'Activation, Retention, Churn known',
            'Growth channel tested'
        ],
        exitCriteria: [
            'Performance Summary Sheet created',
            'Decision Matrix filled',
            'Chosen Strategic Path (Scale/Optimize/Pivot/Kill)',
            '90-Day Action Plan created'
        ],
        artifacts: [
            { id: 'performance-summary', name: 'Performance Summary Sheet', description: '1-page summary of all key metrics.', isMandatory: true, type: 'text' },
            { id: 'decision-matrix', name: 'Decision Matrix', description: 'Formal decision framework analysis.', isMandatory: true, type: 'text' },
            { id: 'strategic-path', name: 'Chosen Strategic Path', description: 'The final decision.', isMandatory: true, type: 'text' },
            { id: 'action-plan', name: '90-Day Action Plan', description: 'What happens next based on decision.', isMandatory: true, type: 'text' }
        ],
        instructions: [
            { title: 'The Decision', content: ['Scale: Product-market fit emerging.', 'Optimize: Core idea works, execution weak.', 'Pivot: Opportunity exists, framing wrong.', 'Kill: Market not validating.'] },
            { title: 'Psychology', content: ['Remove ego.', 'Killing early = strength.'] }
        ],
        statusSignals: {
            ready: 'Decision is obvious from data',
            weak: 'You are debating the data',
            fail: 'You are avoiding the decision'
        }
    },
    {
        id: 9,
        name: 'Systemization & Factory Stage',
        goal: 'To turn this from a single product into a repeatable machine (Founder -> Operator).',
        entryCriteria: [
            'One product completed full 8-stage cycle',
            'Real revenue exists',
            'Decision made'
        ],
        exitCriteria: [
            'POS Documented',
            'Weekly review rhythm stable (4+ weeks)',
            'Growth channel predictable',
            'Delegation possible',
            'New product pipeline active'
        ],
        artifacts: [
            { id: 'pos-playbook', name: 'POS Playbook', description: 'Documented process for the next product.', isMandatory: true, type: 'text' },
            { id: 'operating-rhythm', name: 'Weekly Operating Rhythm', description: 'Calendar/Agenda for weekly CEO review.', isMandatory: true, type: 'text' },
            { id: 'metrics-dashboard', name: 'Metrics Command Dashboard', description: 'Level 1-3 metrics tracking.', isMandatory: true, type: 'link' },
            { id: 'product-backlog', name: 'Product Backlog System', description: 'Pipeline for next ideas.', isMandatory: true, type: 'text' }
        ],
        instructions: [
            { title: 'The Goal', content: ['Remove founder dependency.', 'Turn chaos into process.'] },
            { title: 'Weekly Rhythm', content: ['Review Revenue, Activation, Retention, Churn.', 'Decide what stays, stops, changes.'] }
        ],
        statusSignals: {
            ready: 'System runs without you constantly intervening',
            weak: 'You are the bottleneck',
            fail: 'Everything is in your head'
        }
    }
];
