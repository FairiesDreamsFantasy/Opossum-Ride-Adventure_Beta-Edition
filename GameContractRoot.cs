namespace Opossum.Root
{
    public static class GameContractRoot
    {
        public const string Title = "Opossum Ride Adventure";
        public const int SacredJillCount = 24;
        public const int CompactJackCount = 8;
        public const int RiderCount = 8;

        public static bool ValidateWorldRange(int worldId, int levelId)
        {
            return worldId switch
            {
                1 => levelId >= 0 && levelId <= 40,
                2 => levelId >= 0 && levelId <= 7,
                3 => levelId >= 0 && levelId <= 30,
                4 => levelId >= 1 && levelId <= 40,
                _ => false
            };
        }

        public static bool ValidateBiometrics(bool isJill, double shoulderIn, double bodyLengthIn)
        {
            return isJill
                ? (shoulderIn >= 60.0 && bodyLengthIn >= 84.0)
                : (shoulderIn >= 36.0 && bodyLengthIn >= 58.0);
        }
    }
}
