
/* ============================================================
   STHEVRA TECHNOLOGIES
   Corporate Website - Main JavaScript

   Responsibilities:
   1. Manage Light and Dark themes.
   2. Animate the Quality Delivery Pipeline.

   Design principles:
   - Keep functions small and easy to understand.
   - Keep application JavaScript in this file.
   - Let CSS control the visual appearance and animation.
============================================================ */

document.addEventListener("DOMContentLoaded", function () {

    /* ========================================================
       01. THEME MANAGEMENT
    ======================================================== */

    const THEME_STORAGE_KEY = "sthevra-theme-preference";

    const htmlElement = document.documentElement;

    // Single Light/Dark theme toggle.
    const themeToggle = document.getElementById("theme-switcher");

    // Company logos that change according to the selected theme.
    const companyLogos = document.querySelectorAll(
        "[data-logo-light][data-logo-dark]"
    );


    // Return the saved theme. Light is the default.
    function getSavedTheme() {

        try {
            const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

            if (savedTheme === "light" || savedTheme === "dark") {
                return savedTheme;
            }

        } catch (error) {
            // Use Light theme if browser storage is unavailable.
        }

        return "light";
    }


    // Update all company logos according to the selected theme.
    function updateCompanyLogo(theme) {

        companyLogos.forEach(function (logo) {

            const lightLogo = logo.dataset.logoLight;
            const darkLogo = logo.dataset.logoDark;

            logo.src = theme === "dark"
                ? darkLogo
                : lightLogo;

        });

    }


    // Update the toggle position, icon and accessibility state.
    function updateActiveThemeButton(theme) {

        if (!themeToggle) {
            return;
        }

        const isDarkTheme = theme === "dark";

        const themeIcon = document.getElementById("theme-toggle-icon");

        themeToggle.setAttribute(
            "aria-checked",
            String(isDarkTheme)
        );

        themeToggle.setAttribute(
            "aria-label",
            isDarkTheme
                ? "Switch to light theme"
                : "Switch to dark theme"
        );

        themeToggle.setAttribute(
            "title",
            isDarkTheme
                ? "Switch to light theme"
                : "Switch to dark theme"
        );

        if (themeIcon) {
            themeIcon.className = isDarkTheme
                ? "bi bi-sun-fill"
                : "bi bi-moon-stars-fill";
        }

    }


    // Apply the selected theme to the website.
    function applyTheme(theme) {

        const selectedTheme =
            theme === "dark" ? "dark" : "light";

        htmlElement.setAttribute(
            "data-theme",
            selectedTheme
        );

        updateActiveThemeButton(selectedTheme);
        updateCompanyLogo(selectedTheme);

    }


    // Toggle between Light and Dark themes.
    if (themeToggle) {

        themeToggle.addEventListener("click", function () {

            const currentTheme =
                htmlElement.getAttribute("data-theme");

            const selectedTheme =
                currentTheme === "dark" ? "light" : "dark";

            try {
                localStorage.setItem(
                    THEME_STORAGE_KEY,
                    selectedTheme
                );
            } catch (error) {
                // Theme still changes for the current visit.
            }

            applyTheme(selectedTheme);

        });

    }


    // Apply the saved theme when the website loads.
    applyTheme(getSavedTheme());


    /* ========================================================
       02. QUALITY DELIVERY PIPELINE

       Five stages:
       01. Code Check-in
       02. Sanity
       03. Smoke
       04. Regression
       05. Release

       Total animation cycle: 44 seconds.
       This matches the Hero orbit rotation duration.
    ======================================================== */

    const pipeline = document.getElementById("quality-pipeline");

    // Some pages may not contain the pipeline.
    if (!pipeline) {
        return;
    }

    const pipelineStages = pipeline.querySelectorAll(
        ".quality-pipeline-stage"
    );

    const pipelineTraveller = pipeline.querySelector(
        ".quality-pipeline-traveller"
    );

    const feedbackMessage = pipeline.querySelector(
        ".quality-pipeline-feedback-message"
    );

    const feedbackPanel = pipeline.querySelector(
        ".quality-pipeline-feedback"
    );


    // Stop here if the required pipeline elements are missing.
    if (pipelineStages.length !== 5) {
        return;
    }


    // Timing configuration.
    const TOTAL_CYCLE_TIME = 20000;

    const STAGE_TIME =
        TOTAL_CYCLE_TIME / pipelineStages.length;


    // Messages displayed while each stage runs and completes.
    const stageMessages = [
        {
            active: "Receiving code change",
            complete: "Commit received"
        },
        {
            active: "Sanity validation running",
            complete: "Sanity passed"
        },
        {
            active: "Smoke validation running",
            complete: "Smoke passed"
        },
        {
            active: "Regression running",
            complete: "Regression passed"
        },
        {
            active: "Preparing release",
            complete: "Ready to release"
        }
    ];


    let currentStageIndex = 0;

    let stageTimer = null;

    let feedbackTimer = null;


    /* --------------------------------------------------------
       02.01 MOVE THE PIPELINE TRACKER

       The marker follows the currently active stage.
       Desktop: moves horizontally.
       Mobile: moves vertically.
    -------------------------------------------------------- */

    function movePipelineMarker(stageIndex) {

        if (!pipelineTraveller) {
            return;
        }

        const progress =
            stageIndex / (pipelineStages.length - 1);

        const isMobile = window.matchMedia(
            "(max-width: 767.98px)"
        ).matches;

        if (isMobile) {

            pipelineTraveller.style.left = "50%";

            pipelineTraveller.style.top =
                (progress * 100) + "%";

        } else {

            pipelineTraveller.style.top = "50%";

            pipelineTraveller.style.left =
                (progress * 100) + "%";
        }
    }


    /* --------------------------------------------------------
       02.02 CLEAR PREVIOUS STAGE STATES
    -------------------------------------------------------- */

    function clearStageStates(stage) {

        stage.classList.remove(
            "is-active",
            "is-complete",
            "is-failed",
            "is-feedback"
        );
    }


    /* --------------------------------------------------------
       02.03 MARK A STAGE AS COMPLETED
    -------------------------------------------------------- */

    function completeStage(stageIndex) {

        const stage = pipelineStages[stageIndex];

        if (!stage) {
            return;
        }

        clearStageStates(stage);

        stage.classList.add("is-complete");

        const status = stage.querySelector(
            ".quality-pipeline-status"
        );

        if (status) {
            status.textContent =
                stageMessages[stageIndex].complete;
        }
    }


    /* --------------------------------------------------------
       02.04 ACTIVATE A STAGE

       CSS uses the is-active class to show:
       - Active stage highlighting.
       - Rotating spinner.
       - Running status.
    -------------------------------------------------------- */

    function activateStage(stageIndex) {

        // Remove active styling from every stage before activating another.
        pipelineStages.forEach(function (stage) {
            stage.classList.remove("is-active");
        });

        const stage = pipelineStages[stageIndex];

        if (!stage) {
            return;
        }

        clearStageStates(stage);

        stage.classList.add("is-active");

        const status = stage.querySelector(
            ".quality-pipeline-status"
        );

        if (status) {
            status.textContent =
                stageMessages[stageIndex].active;
        }

        movePipelineMarker(stageIndex);
    }


    /* --------------------------------------------------------
       02.05 RESET THE PIPELINE

       Prepare all stages for a fresh animation cycle.
    -------------------------------------------------------- */

    function resetPipeline() {

        pipelineStages.forEach(function (stage, index) {

            clearStageStates(stage);

            const status = stage.querySelector(
                ".quality-pipeline-status"
            );

            if (!status) {
                return;
            }

            if (index === 0) {
                status.textContent = "Waiting for commit";

            } else if (index === 1) {
                status.textContent = "Waiting for check-in";

            } else if (index === 2) {
                status.textContent = "Waiting for sanity";

            } else if (index === 3) {
                status.textContent = "Waiting for smoke";

            } else {
                status.textContent = "Awaiting validation";
            }

        });


        if (feedbackPanel) {
            feedbackPanel.classList.remove("is-returning");
        }

        if (feedbackMessage) {

            feedbackMessage.textContent =
                "If Sanity finds an issue, feedback returns to the developer for correction and re-validation.";
        }

        currentStageIndex = 0;

        activateStage(currentStageIndex);
    }


    /* --------------------------------------------------------
       02.06 SHOW SANITY FAILURE AND DEVELOPER FEEDBACK

       Demonstration sequence:
       1. Sanity detects an issue.
       2. Stage changes to Failed.
       3. Feedback returns to the developer.
       4. Developer corrects the issue.
       5. Sanity runs again.
       6. Pipeline continues after successful validation.
    -------------------------------------------------------- */

    function showSanityFeedback() {

        const sanityStage = pipelineStages[1];

        if (!sanityStage) {
            return;
        }

        const sanityStatus = sanityStage.querySelector(
            ".quality-pipeline-status"
        );

        // Phase 1: Sanity detects an issue.
        clearStageStates(sanityStage);

        sanityStage.classList.add("is-failed");

        if (sanityStatus) {
            sanityStatus.textContent = "Issue detected";
        }

        if (feedbackMessage) {
            feedbackMessage.textContent =
                "Sanity issue detected — returning feedback to the developer.";
        }

        if (feedbackPanel) {
            feedbackPanel.classList.add("is-returning");
        }


        // Phase 2: Developer receives feedback and corrects the issue.
        feedbackTimer = window.setTimeout(function () {

            clearStageStates(sanityStage);

            sanityStage.classList.add("is-feedback");

            if (sanityStatus) {
                sanityStatus.textContent = "Fix in progress";
            }

            if (feedbackMessage) {
                feedbackMessage.textContent =
                    "Developer corrects the issue — updated code is ready for re-validation.";
            }

        }, 3000);


        // Phase 3: Sanity starts re-validation.
        feedbackTimer = window.setTimeout(function () {

            if (feedbackPanel) {
                feedbackPanel.classList.remove("is-returning");
            }

            clearStageStates(sanityStage);

            sanityStage.classList.add("is-active");

            if (sanityStatus) {
                sanityStatus.textContent = "Re-validating code";
            }

            if (feedbackMessage) {
                feedbackMessage.textContent =
                    "Correction received — Sanity is re-validating the updated code.";
            }

        }, 6000);


        // Phase 4: Sanity passes. Only now can Smoke start.
        feedbackTimer = window.setTimeout(function () {

            completeStage(1);

            if (feedbackMessage) {
                feedbackMessage.textContent =
                    "Sanity passed — quality validation proceeds to Smoke.";
            }

            currentStageIndex = 2;

            activateStage(currentStageIndex);

            // Resume normal pipeline progression.
            stageTimer = window.setTimeout(
                runNextStage,
                STAGE_TIME
            );

        }, 8500);

    }


    /* --------------------------------------------------------
       02.07 RUN THE NEXT PIPELINE STAGE

       Complete the current stage before activating the next one.
       This ensures that only one stage is active at a time.
    -------------------------------------------------------- */

    function runNextStage() {

        window.clearTimeout(stageTimer);

        // Complete the previously active stage.
        completeStage(currentStageIndex);

        // Restart after Release completes.
        if (currentStageIndex === pipelineStages.length - 1) {
            resetPipeline();

            stageTimer = window.setTimeout(
                runNextStage,
                STAGE_TIME
            );

            return;
        }

        // Activate the next stage.
        currentStageIndex++;

        activateStage(currentStageIndex);

        // Sanity gets a dedicated failure and retry sequence.
        if (currentStageIndex === 1) {

            // Give Sanity time to start before showing the issue.
            stageTimer = window.setTimeout(
                showSanityFeedback,
                2000
            );

            return; // Do not advance to Smoke yet.
        }

        // Normal progression for Smoke and subsequent stages.
        stageTimer = window.setTimeout(
            runNextStage,
            STAGE_TIME
        );
    }


    /* --------------------------------------------------------
       02.08 START THE PIPELINE
    -------------------------------------------------------- */

    resetPipeline();

    stageTimer = window.setTimeout(
        runNextStage,
        STAGE_TIME
    );


    /* --------------------------------------------------------
       02.09 HANDLE WINDOW RESIZE

       Reposition the tracker when switching between
       desktop and mobile layouts.
    -------------------------------------------------------- */

    window.addEventListener("resize", function () {

        movePipelineMarker(currentStageIndex);

    });

});
