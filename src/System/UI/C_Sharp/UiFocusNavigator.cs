namespace Opossum.System.UI
{
    public readonly struct UiFocusNode
    {
        public readonly int Id;
        public readonly double CenterX;
        public readonly double CenterY;

        public UiFocusNode(int id, double centerX, double centerY)
        {
            Id = id;
            CenterX = centerX;
            CenterY = centerY;
        }

        public static double DirectionalScore(in UiFocusNode from, in UiFocusNode to, int dirX, int dirY)
        {
            double dx = to.CenterX - from.CenterX;
            double dy = to.CenterY - from.CenterY;
            double dot = dx * dirX + dy * dirY;
            if (dot <= 1e-6) return double.PositiveInfinity;
            double perp = System.Math.Abs(dx * (-dirY) + dy * dirX);
            return dot + 2.5 * perp;
        }
    }
}
