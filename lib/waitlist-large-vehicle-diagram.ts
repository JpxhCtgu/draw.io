export const WAITLIST_LARGE_VEHICLE_DIAGRAM_FILENAME =
    "waitlist-vrp-dasher-supply-architecture.drawio"

export const WAITLIST_LARGE_VEHICLE_DIAGRAM_XML = `<?xml version="1.0" encoding="UTF-8"?>
<mxfile host="app.diagrams.net" modified="2026-05-19T00:00:00.000Z" agent="next-ai-draw-io" version="26.0.0" type="device">
  <diagram id="waitlist-vrp-architecture" name="Waitlist to VRP Dasher Supply Architecture">
    <mxGraphModel dx="1760" dy="1080" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="1680" pageHeight="1040" math="0" shadow="0">
      <root>
        <mxCell id="0"/>
        <mxCell id="1" parent="0"/>

        <mxCell id="title" value="Waitlist Dasher Supply to VRP" style="text;html=1;strokeColor=none;fillColor=none;align=left;verticalAlign=middle;whiteSpace=wrap;rounded=0;fontSize=30;fontStyle=1;fontColor=#172033;" vertex="1" parent="1">
          <mxGeometry x="60" y="34" width="600" height="48" as="geometry"/>
        </mxCell>
        <mxCell id="subtitle" value="Request-scoped architecture for passing facility waitlisted dasher supply from waitlist-service into parcel-service and then into Deep Red VRP. Current use: count waitlisted dashers. Future use: optional per-dasher vehicle cargo volume." style="text;html=1;strokeColor=none;fillColor=none;align=left;verticalAlign=top;whiteSpace=wrap;rounded=0;fontSize=14;fontColor=#4b5563;" vertex="1" parent="1">
          <mxGeometry x="62" y="84" width="940" height="54" as="geometry"/>
        </mxCell>

        <mxCell id="legend-parcel" value="Parcel service" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#dbeafe;strokeColor=#2563eb;fontSize=12;fontStyle=1;fontColor=#111827;" vertex="1" parent="1">
          <mxGeometry x="1040" y="40" width="135" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="legend-waitlist" value="Waitlist service" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#dcfce7;strokeColor=#16a34a;fontSize=12;fontStyle=1;fontColor=#111827;" vertex="1" parent="1">
          <mxGeometry x="1185" y="40" width="135" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="legend-deepred" value="Deep Red" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#f3e8ff;strokeColor=#7e22ce;fontSize=12;fontStyle=1;fontColor=#111827;" vertex="1" parent="1">
          <mxGeometry x="1330" y="40" width="120" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="legend-control" value="Control / fallback" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#fef3c7;strokeColor=#d97706;fontSize=12;fontStyle=1;fontColor=#111827;" vertex="1" parent="1">
          <mxGeometry x="1460" y="40" width="150" height="34" as="geometry"/>
        </mxCell>

        <mxCell id="lane1" value="Parcel Planner" style="swimlane;html=1;startSize=32;rounded=0;fillColor=#eff6ff;strokeColor=#bfdbfe;fontSize=13;fontStyle=1;fontColor=#1e3a8a;" vertex="1" parent="1">
          <mxGeometry x="50" y="155" width="380" height="705" as="geometry"/>
        </mxCell>
        <mxCell id="lane2" value="Parcel Service Supply Adapter" style="swimlane;html=1;startSize=32;rounded=0;fillColor=#f8fafc;strokeColor=#cbd5e1;fontSize=13;fontStyle=1;fontColor=#334155;" vertex="1" parent="1">
          <mxGeometry x="450" y="155" width="380" height="705" as="geometry"/>
        </mxCell>
        <mxCell id="lane3" value="Waitlist Service" style="swimlane;html=1;startSize=32;rounded=0;fillColor=#f0fdf4;strokeColor=#bbf7d0;fontSize=13;fontStyle=1;fontColor=#14532d;" vertex="1" parent="1">
          <mxGeometry x="850" y="155" width="330" height="705" as="geometry"/>
        </mxCell>
        <mxCell id="lane4" value="Deep Red VRP" style="swimlane;html=1;startSize=32;rounded=0;fillColor=#faf5ff;strokeColor=#e9d5ff;fontSize=13;fontStyle=1;fontColor=#581c87;" vertex="1" parent="1">
          <mxGeometry x="1200" y="155" width="430" height="705" as="geometry"/>
        </mxCell>

        <mxCell id="planner" value="ParcelPlannerWorkflow&lt;br&gt;&lt;span style=&quot;font-size:12px&quot;&gt;Runs per facility / sortation set&lt;br&gt;builds dry-run and publish-run VRP calls&lt;/span&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#dbeafe;strokeColor=#2563eb;strokeWidth=2;fontSize=15;fontStyle=1;fontColor=#111827;" vertex="1" parent="1">
          <mxGeometry x="95" y="218" width="285" height="98" as="geometry"/>
        </mxCell>
        <mxCell id="dv" value="Dynamic Value&lt;br&gt;&lt;b&gt;enable_parcel_planner_waitlisted_dashers_for_vrp&lt;/b&gt;&lt;br&gt;&lt;span style=&quot;font-size:12px&quot;&gt;Default false&lt;br&gt;facility-level rollout and rollback&lt;/span&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#fef3c7;strokeColor=#d97706;strokeWidth=2;fontSize=14;fontColor=#111827;" vertex="1" parent="1">
          <mxGeometry x="95" y="382" width="285" height="108" as="geometry"/>
        </mxCell>
        <mxCell id="skip" value="DV off / fetch failure&lt;br&gt;&lt;span style=&quot;font-size:12px&quot;&gt;Proceed without waitlist supply signal&lt;br&gt;VRP fallback remains unchanged&lt;/span&gt;" style="shape=note;whiteSpace=wrap;html=1;backgroundOutline=1;darkOpacity=0.05;fillColor=#fff7ed;strokeColor=#f97316;fontSize=13;fontStyle=1;fontColor=#111827;" vertex="1" parent="1">
          <mxGeometry x="95" y="570" width="285" height="112" as="geometry"/>
        </mxCell>

        <mxCell id="adapter" value="VrpWaitlistSupplyService&lt;br&gt;&lt;span style=&quot;font-size:12px&quot;&gt;Resolves facility-local waitlist date&lt;br&gt;uses waitlist-service only on cache miss&lt;/span&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#e0f2fe;strokeColor=#0284c7;strokeWidth=2;fontSize=15;fontStyle=1;fontColor=#111827;" vertex="1" parent="1">
          <mxGeometry x="500" y="218" width="280" height="106" as="geometry"/>
        </mxCell>
        <mxCell id="cache" value="Redis cache&lt;br&gt;&lt;b&gt;vrp_waitlisted_dashers:{facility}:{date}&lt;/b&gt;&lt;br&gt;&lt;span style=&quot;font-size:12px&quot;&gt;TTL: 5 minutes&lt;br&gt;keeps waitlist-service QPS low&lt;/span&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#fef3c7;strokeColor=#d97706;strokeWidth=2;fontSize=14;fontColor=#111827;" vertex="1" parent="1">
          <mxGeometry x="500" y="382" width="280" height="112" as="geometry"/>
        </mxCell>
        <mxCell id="model" value="GenerateRoutesParams&lt;br&gt;&lt;b&gt;facilityWaitlistedDashers&lt;/b&gt;&lt;br&gt;&lt;span style=&quot;font-size:12px&quot;&gt;Current count: waitlistedDashers.size&lt;br&gt;Future: optional vehicle volume&lt;/span&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#dbeafe;strokeColor=#2563eb;strokeWidth=2;fontSize=14;fontColor=#111827;" vertex="1" parent="1">
          <mxGeometry x="500" y="570" width="280" height="114" as="geometry"/>
        </mxCell>

        <mxCell id="rpc" value="FetchFacilityWaitlistedDashers RPC&lt;br&gt;&lt;span style=&quot;font-size:12px&quot;&gt;Input: facility_ids + explicit waitlist_date&lt;br&gt;Output: FacilityWaitlistedDashers[]&lt;br&gt;No ranking or preference calculation&lt;/span&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#dcfce7;strokeColor=#16a34a;strokeWidth=2;fontSize=14;fontStyle=1;fontColor=#111827;" vertex="1" parent="1">
          <mxGeometry x="895" y="230" width="240" height="132" as="geometry"/>
        </mxCell>
        <mxCell id="repo" value="WaitlistRepository&lt;br&gt;&lt;span style=&quot;font-size:12px&quot;&gt;Reads existing active entries&lt;br&gt;maps dasher_id&lt;br&gt;maps optional vehicle cargo volume when present&lt;/span&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#dcfce7;strokeColor=#16a34a;strokeWidth=2;fontSize=14;fontStyle=1;fontColor=#111827;" vertex="1" parent="1">
          <mxGeometry x="895" y="452" width="240" height="126" as="geometry"/>
        </mxCell>
        <mxCell id="db" value="Existing waitlist storage&lt;br&gt;&lt;span style=&quot;font-size:12px&quot;&gt;No new DB table&lt;br&gt;No migration&lt;br&gt;vehicle volume remains optional&lt;/span&gt;" style="shape=cylinder3d;whiteSpace=wrap;html=1;boundedLbl=1;backgroundOutline=1;size=15;fillColor=#f0fdf4;strokeColor=#16a34a;strokeWidth=2;fontSize=13;fontStyle=1;fontColor=#111827;" vertex="1" parent="1">
          <mxGeometry x="930" y="650" width="170" height="116" as="geometry"/>
        </mxCell>

        <mxCell id="request" value="Deep Red GenerateRoutesRequest&lt;br&gt;&lt;b&gt;facility_waitlisted_dashers&lt;/b&gt;&lt;br&gt;&lt;span style=&quot;font-size:12px&quot;&gt;Request-scoped supply signal&lt;br&gt;supports replay and simulation&lt;/span&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#f3e8ff;strokeColor=#7e22ce;strokeWidth=2;fontSize=15;fontStyle=1;fontColor=#111827;" vertex="1" parent="1">
          <mxGeometry x="1250" y="218" width="320" height="112" as="geometry"/>
        </mxCell>
        <mxCell id="vrp" value="VRP Shogun / Samurai&lt;br&gt;&lt;span style=&quot;font-size:12px&quot;&gt;Uses request parameter instead of fetching waitlist snapshots&lt;br&gt;feeds large batch planning&lt;/span&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#f3e8ff;strokeColor=#7e22ce;strokeWidth=2;fontSize=15;fontStyle=1;fontColor=#111827;" vertex="1" parent="1">
          <mxGeometry x="1250" y="396" width="320" height="112" as="geometry"/>
        </mxCell>
        <mxCell id="future" value="Future vehicle tiering&lt;br&gt;&lt;span style=&quot;font-size:12px&quot;&gt;Read preferred_vehicle_cargo_volume_cubic_meters per dasher&lt;br&gt;threshold logic stays in Deep Red&lt;/span&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#fee2e2;strokeColor=#dc2626;strokeWidth=2;fontSize=14;fontStyle=1;fontColor=#111827;" vertex="1" parent="1">
          <mxGeometry x="1250" y="590" width="320" height="116" as="geometry"/>
        </mxCell>

        <mxCell id="release" value="Release order&lt;br&gt;&lt;span style=&quot;font-size:12px&quot;&gt;1. Publish proto artifacts&lt;br&gt;2. Deploy waitlist-service RPC&lt;br&gt;3. Deploy parcel-service caller&lt;br&gt;4. Enable DV by facility&lt;/span&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#f8fafc;strokeColor=#64748b;dashed=1;strokeWidth=2;fontSize=13;fontStyle=1;fontColor=#111827;" vertex="1" parent="1">
          <mxGeometry x="95" y="755" width="1480" height="74" as="geometry"/>
        </mxCell>

        <mxCell id="e-planner-adapter" value="facility_id" style="endArrow=block;html=1;rounded=0;strokeColor=#2563eb;strokeWidth=2;fontSize=12;fontColor=#111827;" edge="1" parent="1" source="planner" target="adapter">
          <mxGeometry relative="1" as="geometry"/>
        </mxCell>
        <mxCell id="e-dv-adapter" value="enabled" style="endArrow=block;html=1;rounded=0;strokeColor=#d97706;strokeWidth=2;fontSize=12;fontColor=#111827;" edge="1" parent="1" source="dv" target="adapter">
          <mxGeometry relative="1" as="geometry"/>
        </mxCell>
        <mxCell id="e-dv-skip" value="disabled" style="endArrow=block;html=1;rounded=0;dashed=1;strokeColor=#d97706;strokeWidth=2;fontSize=12;fontColor=#111827;" edge="1" parent="1" source="dv" target="skip">
          <mxGeometry relative="1" as="geometry"/>
        </mxCell>
        <mxCell id="e-adapter-cache" value="read/write" style="endArrow=block;html=1;rounded=0;strokeColor=#d97706;strokeWidth=2;fontSize=12;fontColor=#111827;" edge="1" parent="1" source="adapter" target="cache">
          <mxGeometry relative="1" as="geometry"/>
        </mxCell>
        <mxCell id="e-cache-model" value="cache hit" style="endArrow=block;html=1;rounded=0;strokeColor=#d97706;strokeWidth=2;fontSize=12;fontColor=#111827;" edge="1" parent="1" source="cache" target="model">
          <mxGeometry relative="1" as="geometry"/>
        </mxCell>
        <mxCell id="e-cache-rpc" value="cache miss" style="endArrow=block;html=1;rounded=0;strokeColor=#16a34a;strokeWidth=2;fontSize=12;fontColor=#111827;" edge="1" parent="1" source="cache" target="rpc">
          <mxGeometry relative="1" as="geometry">
            <Array as="points">
              <mxPoint x="805" y="438"/>
              <mxPoint x="805" y="296"/>
            </Array>
          </mxGeometry>
        </mxCell>
        <mxCell id="e-rpc-repo" value="getDashersWaiting" style="endArrow=block;html=1;rounded=0;strokeColor=#16a34a;strokeWidth=2;fontSize=12;fontColor=#111827;" edge="1" parent="1" source="rpc" target="repo">
          <mxGeometry relative="1" as="geometry"/>
        </mxCell>
        <mxCell id="e-repo-db" value="read existing entries" style="endArrow=block;html=1;rounded=0;strokeColor=#16a34a;strokeWidth=2;fontSize=12;fontColor=#111827;" edge="1" parent="1" source="repo" target="db">
          <mxGeometry relative="1" as="geometry"/>
        </mxCell>
        <mxCell id="e-rpc-model" value="WaitlistedDasher[]" style="endArrow=block;html=1;rounded=0;strokeColor=#16a34a;strokeWidth=2;fontSize=12;fontColor=#111827;" edge="1" parent="1" source="rpc" target="model">
          <mxGeometry relative="1" as="geometry">
            <Array as="points">
              <mxPoint x="1015" y="395"/>
              <mxPoint x="815" y="625"/>
            </Array>
          </mxGeometry>
        </mxCell>
        <mxCell id="e-model-request" value="serialize" style="endArrow=block;html=1;rounded=0;strokeColor=#7e22ce;strokeWidth=2;fontSize=12;fontColor=#111827;" edge="1" parent="1" source="model" target="request">
          <mxGeometry relative="1" as="geometry">
            <Array as="points">
              <mxPoint x="815" y="627"/>
              <mxPoint x="1190" y="274"/>
            </Array>
          </mxGeometry>
        </mxCell>
        <mxCell id="e-request-vrp" value="GenerateRoutes" style="endArrow=block;html=1;rounded=0;strokeColor=#7e22ce;strokeWidth=2;fontSize=12;fontColor=#111827;" edge="1" parent="1" source="request" target="vrp">
          <mxGeometry relative="1" as="geometry"/>
        </mxCell>
        <mxCell id="e-vrp-future" value="later phase" style="endArrow=block;html=1;rounded=0;dashed=1;strokeColor=#dc2626;strokeWidth=2;fontSize=12;fontColor=#111827;" edge="1" parent="1" source="vrp" target="future">
          <mxGeometry relative="1" as="geometry"/>
        </mxCell>
        <mxCell id="e-skip-vrp" value="fallback path" style="endArrow=block;html=1;rounded=0;dashed=1;strokeColor=#64748b;strokeWidth=2;fontSize=12;fontColor=#111827;" edge="1" parent="1" source="skip" target="vrp">
          <mxGeometry relative="1" as="geometry">
            <Array as="points">
              <mxPoint x="405" y="626"/>
              <mxPoint x="1185" y="452"/>
            </Array>
          </mxGeometry>
        </mxCell>
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>`
