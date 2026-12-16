namespace Opossum.World.World4
{
    public static class WildernessRoundSchedule
    {
        private static readonly string[] Biomes = { "Desert", "Forest", "Plain", "Mountains", "Cave" };

        public static string ResolveBiomeForLevel(int levelIndex)
        {
            if (levelIndex < 1 || levelIndex > 40) return "OutOfBounds";
            return Biomes[(levelIndex - 1) % Biomes.Length];
        }

        public static int ResolveRoundNumber(int levelIndex)
        {
            if (levelIndex < 1 || levelIndex > 40) return 0;
            return ((levelIndex - 1) / 5) + 1;
        }
    }
}
