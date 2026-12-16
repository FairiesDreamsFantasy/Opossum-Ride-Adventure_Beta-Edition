package opossum.root;

public final class GameBootRoot {
    private GameBootRoot() {}

    public static double computeFrameHeadroomPercent(double frameTimeMs, double targetFps) {
        double fps = Math.max(1.0, targetFps);
        double budgetMs = 1000.0 / fps;
        return ((budgetMs - frameTimeMs) / budgetMs) * 100.0;
    }
}
