namespace Opossum.Arena.CropField
{
    public enum SolarHarvesterMode
    {
        DormantCharging,
        RowScanPatrol,
        YieldAvoidancePause,
        TurnaroundHeadland
    }

    public sealed class AgriculturalHarvesterFSM
    {
        public SolarHarvesterMode CurrentMode { get; private set; } = SolarHarvesterMode.RowScanPatrol;

        public SolarHarvesterMode EvaluateStep(double solarChargeRatio, double obstacleProximityM)
        {
            if (obstacleProximityM <= 6.0)
            {
                CurrentMode = SolarHarvesterMode.YieldAvoidancePause;
                return CurrentMode;
            }
            if (solarChargeRatio < 0.15)
            {
                CurrentMode = SolarHarvesterMode.DormantCharging;
                return CurrentMode;
            }
            CurrentMode = SolarHarvesterMode.RowScanPatrol;
            return CurrentMode;
        }
    }
}
