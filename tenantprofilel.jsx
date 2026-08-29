<!DOCTYPE html><html class="light" lang="en" style=""><head>
<meta charset="utf-8">
<meta content="width=device-width, initial-scale=1.0" name="viewport">
<title>Tenant Profile</title>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&amp;display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet">
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-secondary-fixed-variant": "#2f4d41",
                        "tertiary-fixed-dim": "#ccc5be",
                        "tertiary-container": "#79746d",
                        "on-primary-fixed": "#390b00",
                        "surface-container-high": "#e2e8f8",
                        "tertiary-fixed": "#e9e1d9",
                        "outline": "#8e7168",
                        "on-background": "#151c27",
                        "primary-fixed": "#ffdbd0",
                        "surface-variant": "#dce2f3",
                        "primary": "#a93200",
                        "inverse-on-surface": "#ebf1ff",
                        "surface-container-highest": "#dce2f3",
                        "surface-container": "#e7eefe",
                        "on-tertiary-fixed": "#1e1b17",
                        "secondary-container": "#c6e7d7",
                        "on-surface-variant": "#5a4139",
                        "on-tertiary-container": "#fffbff",
                        "on-tertiary": "#ffffff",
                        "surface-tint": "#ad3300",
                        "inverse-surface": "#2a313d",
                        "on-tertiary-fixed-variant": "#4a4641",
                        "on-secondary-fixed": "#022017",
                        "inverse-primary": "#ffb59e",
                        "on-secondary": "#ffffff",
                        "on-error": "#ffffff",
                        "surface-bright": "#f9f9ff",
                        "on-primary": "#ffffff",
                        "on-error-container": "#93000a",
                        "surface-container-lowest": "#ffffff",
                        "surface-container-low": "#f0f3ff",
                        "background": "#f9f9ff",
                        "primary-container": "#cf4510",
                        "outline-variant": "#e2bfb5",
                        "secondary": "#476558",
                        "on-primary-container": "#fffbff",
                        "secondary-fixed": "#c9eada",
                        "on-surface": "#151c27",
                        "primary-fixed-dim": "#ffb59e",
                        "error-container": "#ffdad6",
                        "surface": "#f9f9ff",
                        "surface-dim": "#d3daea",
                        "error": "#ba1a1a",
                        "tertiary": "#605b55",
                        "on-secondary-container": "#4b695c",
                        "secondary-fixed-dim": "#adcebe",
                        "on-primary-fixed-variant": "#842500"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "stack-gap": "16px",
                        "section-padding": "24px",
                        "inline-gap": "12px",
                        "container-margin": "20px",
                        "card-padding": "16px"
                    },
                    "fontFamily": {
                        "body-md": ["Plus Jakarta Sans"],
                        "headline-xl": ["Plus Jakarta Sans"],
                        "headline-lg-mobile": ["Plus Jakarta Sans"],
                        "headline-lg": ["Plus Jakarta Sans"],
                        "label-lg": ["Plus Jakarta Sans"],
                        "label-md": ["Plus Jakarta Sans"],
                        "body-lg": ["Plus Jakarta Sans"],
                        "headline-md": ["Plus Jakarta Sans"]
                    },
                    "fontSize": {
                        "body-md": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
                        "headline-xl": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "headline-lg-mobile": ["28px", { "lineHeight": "36px", "fontWeight": "700" }],
                        "headline-lg": ["24px", { "lineHeight": "32px", "letterSpacing": "-0.01em", "fontWeight": "700" }],
                        "label-lg": ["14px", { "lineHeight": "20px", "fontWeight": "600" }],
                        "label-md": ["12px", { "lineHeight": "16px", "fontWeight": "500" }],
                        "body-lg": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                        "headline-md": ["20px", { "lineHeight": "28px", "fontWeight": "600" }]
                    }
                }
            }
        }
    </script>
<style>
        .hide-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
    </style>
</head>
<body class="bg-surface text-on-surface font-body-md min-h-screen pb-24 md:pb-0 flex flex-col items-center">
<div class="w-full max-w-2xl bg-surface flex-grow shadow-[0_4px_30px_rgba(0,0,0,0.03)] flex flex-col relative overflow-hidden">
<!-- TopAppBar -->
<header class="w-full top-0 sticky z-40 bg-surface dark:bg-surface-dim shadow-sm flex items-center justify-between px-container-margin h-16 transition-colors">
<button class="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-variant/50 transition-colors active:scale-95 text-on-surface-variant">
<span class="material-symbols-outlined" data-icon="arrow_back">arrow_back</span>
</button>
<h1 class="font-headline-md text-headline-md font-bold text-primary text-center flex-grow">Profile</h1>
<button class="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-variant/50 transition-colors active:scale-95 text-on-surface-variant">
<span class="material-symbols-outlined" data-icon="settings">settings</span>
</button>
</header>
<main class="flex-grow overflow-y-auto hide-scrollbar flex flex-col gap-section-padding pb-section-padding pt-stack-gap">
<!-- Profile Header -->
<section class="px-container-margin flex flex-col items-center text-center">
<div class="relative mb-stack-gap">
<img class="w-32 h-32 rounded-full object-cover border-4 border-surface shadow-[0_8px_24px_rgba(169,50,0,0.15)] bg-surface-container-high" data-alt="A high-quality, professional headshot of a young man, smiling warmly. The lighting is soft and flattering, highlighting a friendly and approachable demeanor. He is wearing casual but neat clothing, suitable for a professional profile picture. The background is slightly blurred and bright, suggesting an outdoor or well-lit indoor setting with a warm, optimistic color palette." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3hrLF3rbwD4sq136XfHZzbAtAQhORvtdxEgIPH-KD_0WLYbedmYkp80HVGFl-CQWHxV8Xvn_Pzv87Me-cQ9iKft-kvWfloljc_V4tFIVZlwoo1GraDdDt5gIbVB7oFK2Oz5uUTUr9fPnnu_mW2bxVGwL5V5r3vMSo9savveu81rjKTG9yV3SPC3IsG3LOf1t4uLCn4m94tylNcY-puwfbxl6_06kkXyJrFQGOJ9J6yFb9C2s8tYJKOg">
<div class="absolute bottom-1 right-1 bg-primary text-on-primary rounded-full w-8 h-8 flex items-center justify-center border-2 border-surface shadow-sm" title="Verified Seeker">
<span class="material-symbols-outlined text-[18px]" data-icon="verified" data-weight="fill" style="font-variation-settings: &quot;FILL&quot; 1;">verified</span>
</div>
</div>
<h2 class="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mb-1">Abebe Kebede</h2>
<p class="font-body-md text-body-md text-on-surface-variant">Property Seeker</p>
<div class="mt-inline-gap flex gap-inline-gap">
<span class="inline-flex items-center gap-1 bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full font-label-md text-label-md">
<span class="material-symbols-outlined text-[16px]" data-icon="home_work">home_work</span> Searching in Addis Ababa
                    </span>
</div>
</section>
<!-- Saved Listings -->
<section class="flex flex-col gap-inline-gap">
<div class="px-container-margin flex justify-between items-end">
<h3 class="font-headline-md text-headline-md text-on-surface">Saved Houses</h3>
<button class="font-label-md text-label-md text-primary hover:underline">View all</button>
</div>
<div class="flex overflow-x-auto hide-scrollbar gap-stack-gap px-container-margin snap-x snap-mandatory pb-4">
<!-- Card 1 -->
<div class="min-w-[280px] w-[80vw] max-w-[320px] bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.04)] snap-center flex-shrink-0 border border-surface-variant/30">
<div class="relative h-40">
<img class="w-full h-full object-cover" data-alt="A beautiful modern villa with clean lines and large windows, bathed in warm sunset light. The property features a minimalist garden with small trees and a paved driveway. The overall aesthetic is upscale, inviting, and contemporary, using a color palette of crisp whites, warm earthy tones, and lush greens." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgNq1aCWCbaauw_uvzj7JhFaZ1Ctuc5UEHvNDyoLQDcjM48YQMCYjIManQT2kbmwlXBvv2T97C9XgNAqEWMzxUXqAXmf8KzY3A5qlO2iYn60T3cohzDv0WTAeRjNv78Pxg7vCauUnXB6TuaMp1CuyVQAmsVOp293MeWfyfAgOIza60HyT0jRfZ86LOOwG1gg7-afDEt4iIjwuUwtLcrJt_PfbY_by7t49uXwU2Cgqqy7Jbarznn_uTkg">
<button class="absolute top-2 right-2 w-8 h-8 bg-surface/80 backdrop-blur-sm rounded-full flex items-center justify-center text-primary shadow-sm">
<span class="material-symbols-outlined text-[18px]" data-icon="favorite" data-weight="fill" style="font-variation-settings: &quot;FILL&quot; 1;">favorite</span>
</button>
</div>
<div class="p-card-padding flex flex-col gap-2">
<h4 class="font-label-lg text-label-lg text-on-surface truncate">Modern Tabor Villa</h4>
<p class="font-body-md text-body-md text-primary font-bold">ETB 45,000 <span class="text-on-surface-variant font-normal text-xs">/mo</span></p>
<div class="flex items-center gap-3 text-on-surface-variant font-label-md text-label-md mt-1">
<span class="flex items-center gap-1"><span class="material-symbols-outlined text-[14px]" data-icon="bed">bed</span> 3</span>
<span class="flex items-center gap-1"><span class="material-symbols-outlined text-[14px]" data-icon="shower">shower</span> 2</span>
</div>
</div>
</div>
<!-- Card 2 -->
<div class="min-w-[280px] w-[80vw] max-w-[320px] bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.04)] snap-center flex-shrink-0 border border-surface-variant/30">
<div class="relative h-40">
<img class="w-full h-full object-cover" data-alt="An interior shot of a spacious, sunlit apartment living room. The room has high ceilings, hardwood floors, and large floor-to-ceiling windows showing a cityscape. The furniture is modern and stylish, featuring a comfortable gray sofa, a glass coffee table, and abstract art on the walls. The atmosphere is serene and urban." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAt5KWo3BvC5Y9NcjFPyZP3qOhXPodY1744F9JGAaaQQ6HO2Iw9ILu8xtlEKyZCU8r979PGHMBVhAWo3smMZOsmNmjFCTDioYgsY4_fOCoWAWiq5xChugGPh1sp4I6krA2FONG9KtGloPyFglAJQWbXJn7ZLhfhPl8h82CowQifolW6GRT8s6r7fL-5wwp9dlbt84v0GlPnRVbK0tFUxTdGIoAylXrEICoBijoE8qGbOhcpe5MZCpNFPA">
<button class="absolute top-2 right-2 w-8 h-8 bg-surface/80 backdrop-blur-sm rounded-full flex items-center justify-center text-primary shadow-sm">
<span class="material-symbols-outlined text-[18px]" data-icon="favorite" data-weight="fill" style="font-variation-settings: &quot;FILL&quot; 1;">favorite</span>
</button>
</div>
<div class="p-card-padding flex flex-col gap-2">
<h4 class="font-label-lg text-label-lg text-on-surface truncate">Bole Skyline Apartment</h4>
<p class="font-body-md text-body-md text-primary font-bold">ETB 60,000 <span class="text-on-surface-variant font-normal text-xs">/mo</span></p>
<div class="flex items-center gap-3 text-on-surface-variant font-label-md text-label-md mt-1">
<span class="flex items-center gap-1"><span class="material-symbols-outlined text-[14px]" data-icon="bed">bed</span> 2</span>
<span class="flex items-center gap-1"><span class="material-symbols-outlined text-[14px]" data-icon="shower">shower</span> 2</span>
</div>
</div>
</div>
</div>
</section>
<!-- Settings List -->
<section class="px-container-margin pb-stack-gap">
<div class="bg-surface-container-lowest rounded-xl shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-surface-variant/40 overflow-hidden">
<ul class="flex flex-col divide-y divide-surface-variant/50">
<li class="">
<button class="w-full flex items-center justify-between p-card-padding hover:bg-surface-container/50 transition-colors active:bg-surface-variant/50">
<div class="flex items-center gap-inline-gap">
<div class="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant">
<span class="material-symbols-outlined" data-icon="person_edit">person_edit</span>
</div>
<span class="font-label-lg text-label-lg text-on-surface">Edit Personal Details</span>
</div>
<span class="material-symbols-outlined text-on-surface-variant/50" data-icon="chevron_right">chevron_right</span>
</button>
</li>
<li class="">
<button class="w-full flex items-center justify-between p-card-padding hover:bg-surface-container/50 transition-colors active:bg-surface-variant/50">
<div class="flex items-center gap-inline-gap">
<div class="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant">
<span class="material-symbols-outlined" data-icon="favorite">favorite</span>
</div>
<span class="font-label-lg text-label-lg text-on-surface">My Saved Houses</span>
</div>
<span class="material-symbols-outlined text-on-surface-variant/50" data-icon="chevron_right">chevron_right</span>
</button>
</li>
<li class="">
<button class="w-full flex items-center justify-between p-card-padding hover:bg-surface-container/50 transition-colors active:bg-surface-variant/50">
<div class="flex items-center gap-inline-gap">
<div class="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant">
<span class="material-symbols-outlined" data-icon="notifications">notifications</span>
</div>
<span class="font-label-lg text-label-lg text-on-surface">Notification Settings</span>
</div>
<span class="material-symbols-outlined text-on-surface-variant/50" data-icon="chevron_right">chevron_right</span>
</button>
</li>
<li class="">
<button class="w-full flex items-center justify-between p-card-padding hover:bg-surface-container/50 transition-colors active:bg-surface-variant/50">
<div class="flex items-center gap-inline-gap">
<div class="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant">
<span class="material-symbols-outlined" data-icon="payments">payments</span>
</div>
<span class="font-label-lg text-label-lg text-on-surface">Payment Methods</span>
</div>
<span class="material-symbols-outlined text-on-surface-variant/50" data-icon="chevron_right">chevron_right</span>
</button>
</li>
<li class="">
<button class="w-full flex items-center justify-between p-card-padding hover:bg-surface-container/50 transition-colors active:bg-surface-variant/50">
<div class="flex items-center gap-inline-gap">
<div class="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant">
<span class="material-symbols-outlined" data-icon="help">help</span>
</div>
<span class="font-label-lg text-label-lg text-on-surface">Help &amp; Support</span>
</div>
<span class="material-symbols-outlined text-on-surface-variant/50" data-icon="chevron_right">chevron_right</span>
</button>
</li>
<li class="">
<button class="w-full flex items-center justify-between p-card-padding hover:bg-error-container/20 transition-colors active:bg-error-container/40">
<div class="flex items-center gap-inline-gap">
<div class="w-10 h-10 rounded-full bg-error-container/30 flex items-center justify-center text-error">
<span class="material-symbols-outlined" data-icon="logout">logout</span>
</div>
<span class="font-label-lg text-label-lg text-error">Log Out</span>
</div>
</button>
</li>
</ul>
</div>
</section>
</main>
<!-- BottomNavBar (Mobile Only) -->
<nav class="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 py-3 bg-surface dark:bg-surface-container-highest shadow-lg rounded-t-xl z-50 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
<button class="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-all active:scale-90 duration-200 w-16 h-12 rounded-xl">
<span class="material-symbols-outlined" data-icon="search">search</span>
<span class="font-label-md text-label-md mt-1">Explore</span>
</button>
<button class="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-all active:scale-90 duration-200 w-16 h-12 rounded-xl">
<span class="material-symbols-outlined" data-icon="favorite">favorite</span>
<span class="font-label-md text-label-md mt-1">Intersetd</span>
</button>

<button class="flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-full px-4 py-1 hover:bg-surface-container-high transition-all active:scale-90 duration-200">
<span class="material-symbols-outlined" data-icon="person" data-weight="fill" style="font-variation-settings: &quot;FILL&quot; 1;">person</span>
<span class="font-label-md text-label-md mt-1 font-bold">Profile</span>
</button>
</nav>
</div>


</body></html>