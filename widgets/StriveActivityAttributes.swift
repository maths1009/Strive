import ActivityKit
import WidgetKit
import SwiftUI

struct StriveActivityAttributes: ActivityAttributes {
    public struct ContentState: Codable, Hashable {
        // Properties sent by expo-live-activity
        var title: String // We will put Distance here
        var subtitle: String? // We will put Duration here
        var activityState: String? // Custom status if supported, otherwise optional
    }

    // Fixed non-changing properties
    var activityType: String 
}

