// <license>
// SPDX-License-Identifier: Apache-2.0
// 
// Opossum Ride Adventure - C# CLR Object Reference & Mark-Sweep GC Specification
// Target: .NET Standard 2.1 / C# 9.0+
// </license>

using System;
using System.Collections.Generic;

namespace Opossum.RideAdventure.Gemini.Assembly.CSharp
{
    public sealed class ManagedNode
    {
        public string Id { get; }
        public string TypeName { get; }
        public bool IsMarked { get; set; }
        public List<string> OutgoingReferences { get; }

        public ManagedNode(string id, string typeName)
        {
            Id = id ?? throw new ArgumentNullException(nameof(id));
            TypeName = typeName ?? throw new ArgumentNullException(nameof(typeName));
            IsMarked = false;
            OutgoingReferences = new List<string>();
        }
    }

    public sealed class ClrGarbageCollectorSimulator
    {
        private readonly Dictionary<string, ManagedNode> _heap = new();
        private readonly HashSet<string> _gcRoots = new();

        public void Allocate(string id, string typeName)
        {
            _heap[id] = new ManagedNode(id, typeName);
        }

        public void AddRoot(string id) => _gcRoots.Add(id);
        public void RemoveRoot(string id) => _gcRoots.Remove(id);

        public void LinkReference(string fromId, string toId)
        {
            if (_heap.TryGetValue(fromId, out var node))
            {
                node.OutgoingReferences.Add(toId);
            }
        }

        public int Collect()
        {
            foreach (var node in _heap.Values)
            {
                node.IsMarked = false;
            }

            void MarkDfs(string id)
            {
                if (_heap.TryGetValue(id, out var node) && !node.IsMarked)
                {
                    node.IsMarked = true;
                    foreach (var refId in node.OutgoingReferences)
                    {
                        MarkDfs(refId);
                    }
                }
            }

            foreach (var root in _gcRoots)
            {
                MarkDfs(root);
            }

            var toRemove = new List<string>();
            foreach (var (id, node) in _heap)
            {
                if (!node.IsMarked)
                {
                    toRemove.Add(id);
                }
            }

            foreach (var id in toRemove)
            {
                _heap.Remove(id);
            }

            return toRemove.Count;
        }

        public int HeapCount => _heap.Count;
    }
}
