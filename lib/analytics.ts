import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export interface AnalyticsData {
  overview: {
    total_bins: number
    total_routes: number
    total_collections: number
    avg_fill_level: number
  }
  binStatusDistribution: Array<{
    status: string
    count: number
  }>
  collectionTrends: Array<{
    date: string
    collections: number
  }>
  routePerformance: Array<{
    route_name: string
    total_bins: number
    completed_bins: number
    completion_rate: number
  }>
  driverStats: Array<{
    driver_name: string
    total_routes: number
    completed_routes: number
    total_collections: number
  }>
  topBins: Array<{
    bin_id: string
    location: string
    collections_count: number
    avg_fill_level: number
  }>
}

export async function getAnalyticsData(): Promise<AnalyticsData> {
  // Overview stats
  const overviewResult = await sql`
    SELECT 
      (SELECT COUNT(*) FROM bins) as total_bins,
      (SELECT COUNT(*) FROM routes) as total_routes,
      (SELECT COUNT(*) FROM activity_logs WHERE entity_type = 'bin_collection') as total_collections,
      (SELECT AVG(current_fill_level) FROM bins) as avg_fill_level
  `

  // Bin status distribution
  const binStatusResult = await sql`
    SELECT status, COUNT(*) as count
    FROM bins
    GROUP BY status
    ORDER BY count DESC
  `

  // Collection trends (last 30 days)
  const collectionTrendsResult = await sql`
    SELECT 
      DATE(created_at) as date,
      COUNT(*) as collections
    FROM activity_logs
    WHERE entity_type = 'bin_collection'
      AND created_at >= NOW() - INTERVAL '30 days'
    GROUP BY DATE(created_at)
    ORDER BY date DESC
    LIMIT 30
  `

  // Route performance
  const routePerformanceResult = await sql`
    SELECT 
      r.route_name,
      COUNT(rb.id) as total_bins,
      COUNT(CASE WHEN rb.completed THEN 1 END) as completed_bins,
      ROUND((COUNT(CASE WHEN rb.completed THEN 1 END)::numeric / NULLIF(COUNT(rb.id), 0) * 100), 2) as completion_rate
    FROM routes r
    LEFT JOIN route_bins rb ON r.id = rb.route_id
    WHERE r.created_at >= NOW() - INTERVAL '30 days'
    GROUP BY r.id, r.route_name
    ORDER BY completion_rate DESC
    LIMIT 10
  `

  // Driver statistics
  const driverStatsResult = await sql`
    SELECT 
      u.name as driver_name,
      COUNT(DISTINCT r.id) as total_routes,
      COUNT(DISTINCT CASE WHEN r.status = 'completed' THEN r.id END) as completed_routes,
      COUNT(CASE WHEN al.entity_type = 'bin_collection' THEN 1 END) as total_collections
    FROM users u
    LEFT JOIN routes r ON u.id = r.driver_id
    LEFT JOIN activity_logs al ON u.id = al.user_id AND al.entity_type = 'bin_collection'
    WHERE u.role = 'driver'
    GROUP BY u.id, u.name
    ORDER BY total_collections DESC
  `

  // Top bins by collection frequency
  const topBinsResult = await sql`
    SELECT 
      b.bin_id,
      b.location,
      COUNT(al.id) as collections_count,
      AVG(b.current_fill_level) as avg_fill_level
    FROM bins b
    LEFT JOIN activity_logs al ON b.id = al.entity_id AND al.entity_type = 'bin_collection'
    WHERE al.created_at >= NOW() - INTERVAL '30 days' OR al.created_at IS NULL
    GROUP BY b.id, b.bin_id, b.location
    ORDER BY collections_count DESC
    LIMIT 10
  `

  return {
    overview: overviewResult[0] as any,
    binStatusDistribution: binStatusResult as any,
    collectionTrends: collectionTrendsResult as any,
    routePerformance: routePerformanceResult as any,
    driverStats: driverStatsResult as any,
    topBins: topBinsResult as any,
  }
}
