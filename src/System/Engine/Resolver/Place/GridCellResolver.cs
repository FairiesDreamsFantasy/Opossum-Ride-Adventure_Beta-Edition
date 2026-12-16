namespace Opossum.System.Engine.Resolver
{
    public static class SpatialPlaceResolver
    {
        public static (int CellX, int CellZ) WorldToGridCell(double worldX, double worldZ, double cellSizeM = 10.0)
        {
            double size = cellSizeM > 0.1 ? cellSizeM : 10.0;
            int cx = (int)System.Math.Floor(worldX / size);
            int cz = (int)System.Math.Floor(worldZ / size);
            return (cx, cz);
        }
    }
}
