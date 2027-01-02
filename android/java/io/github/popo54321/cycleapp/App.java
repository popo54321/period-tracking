package io.github.popo54321.cycleapp;

/** What makes this Android app My Cycle. Every other Java file is the same in WATCHOUT!. */
final class App {
    static final String DOWNLOADS = "https://github.com/popo54321/period-tracking/releases/latest/download/";
    static final String APK = "my-cycle.apk";
    static final String DOWNLOAD_PAGE = "https://github.com/popo54321/period-tracking/releases/latest";

    /** Where the page keeps its own settings, and where the sister app keeps its own. */
    static final String OWN_KEY = "mycycle.v1";
    static final String OTHER_KEY = "watchout.v1";
    static final String OTHER_PACKAGE = "io.github.popo54321.watchout";

    /** WATCHOUT! reads her answers about contraception and irregular cycles, so both apps give the same dates. */
    static final boolean SHARES_ANSWERS = true;

    private App() { }
}
