using System;
using System.Collections.Generic;

namespace Opossum.System.Registry
{
    public sealed class RegistrySnapshotIndex
    {
        private readonly Dictionary<string, string> _entries = new Dictionary<string, string>(StringComparer.Ordinal);
        public long Revision { get; private set; }

        public void Upsert(string key, string value)
        {
            if (string.IsNullOrEmpty(key)) return;
            _entries[key] = value ?? string.Empty;
            Revision++;
        }

        public bool TryResolve(string key, out string value)
        {
            if (string.IsNullOrEmpty(key))
            {
                value = string.Empty;
                return false;
            }
            return _entries.TryGetValue(key, out value!);
        }
    }
}
