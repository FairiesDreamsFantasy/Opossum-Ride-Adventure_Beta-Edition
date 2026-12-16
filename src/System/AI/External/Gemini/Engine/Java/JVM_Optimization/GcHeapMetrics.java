package gemini.engine.java.jvm;

public final class JvmGcAllocationRate {
    private JvmGcAllocationRate() {}

    public static double youngGenOccupancyRatio(long usedBytes, long capacityBytes) {
        if (capacityBytes <= 0L) return 0.0;
        double ratio = (double) usedBytes / (double) capacityBytes;
        return Math.max(0.0, Math.min(1.0, ratio));
    }

    public static double survivalRatio(long promotedBytes, long allocatedBytes) {
        if (allocatedBytes <= 0L) return 0.0;
        return Math.max(0.0, (double) promotedBytes / (double) allocatedBytes);
    }
}
