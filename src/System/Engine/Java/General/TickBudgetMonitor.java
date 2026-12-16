package system.engine.java;

public final class TickBudgetMonitor {
    private TickBudgetMonitor() {}

    public static double frameUtilizationPercent(double elapsedMs, double targetHz) {
        double hz = Math.max(1.0, targetHz);
        double budgetMs = 1000.0 / hz;
        return Math.max(0.0, (elapsedMs / budgetMs) * 100.0);
    }
}
