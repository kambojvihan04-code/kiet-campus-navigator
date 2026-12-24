#include <algorithm>
#include <fstream>
#include <functional>
#include <iostream>
#include <map>
#include <queue>
#include <string>
#include <vector>
using namespace std;

map<string, vector<pair<string, int>>> graph;

// Dijkstra from one place to all others
void dijkstra(string start, map<string, int> &dist, map<string, string> &parent) {
    priority_queue<pair<int, string>, vector<pair<int, string>>,
                   greater<pair<int, string>>> pq;
    dist[start] = 0;
    pq.push({0, start});

    while (!pq.empty()) {
        int d = pq.top().first;
        string current = pq.top().second;
        pq.pop();
        if (d > dist[current]) continue;

        for (auto &edge : graph[current]) {
            string next = edge.first;
            int newDist = d + edge.second;
            if (!dist.count(next) || newDist < dist[next]) {
                dist[next] = newDist;
                parent[next] = current;
                pq.push({newDist, next});
            }
        }
    }
}

int main() {
    ifstream file("map.txt");
    string a, b;
    int d;
    while (file >> a >> b >> d) {
        graph[a].push_back({b, d});
        graph[b].push_back({a, d});
    }
    if (graph.empty()) {
        cout << "Could not read map.txt\n";
        return 1;
    }

    ofstream out("routes.js");
    out << "const ROUTES = {\n";

    for (auto &from : graph) {
        string start = from.first;
        map<string, int> dist;
        map<string, string> parent;
        dijkstra(start, dist, parent);

        for (auto &to : dist) {
            if (to.first == start) continue;

            vector<string> path;
            for (string p = to.first; p != start; p = parent[p]) path.push_back(p);
            path.push_back(start);
            reverse(path.begin(), path.end());

            out << "  \"" << start << "|" << to.first << "\": {distance: "
                << to.second << ", path: [";
            for (auto &place : path) out << "\"" << place << "\",";
            out << "]},\n";
        }
    }

    out << "};\n";
    cout << "routes.js created\n";
}