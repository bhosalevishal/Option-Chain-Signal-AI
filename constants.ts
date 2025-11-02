export const SAMPLE_INPUT = [
  {
    "data": {
      "timestamp": "2025-11-03T09:20:00.000000Z",
      "index_symbol": "NIFTY",
      "underlying_token": 256265,
      "underlying_price": 25750.5,
      "expiry": "2025-11-04",
      "atm_strike": 25800,
      "atm_iv": 0.095,
      "future_price": 25825.0,
      "max_oi": 24500000,
      "lot_size": 75,
      "exchange": "NFO",
      "CE": {
        "instrument_token": 12203522,
        "tradingsymbol": "NIFTY25N0425800CE",
        "segment": "NFO-OPT",
        "exchange": "NFO",
        "expiry_type": "weekly",
        "last_price": 95.0,
        "ltp_change": -0.15,
        "last_trade_time": "2025-11-03T09:19:00Z",
        "oi": 7850100,
        "oi_change": 0.45,
        "volume": 550224100,
        "is_liquid": true,
        "liquidity_warnings": [],
        "greeks_with_iv": {
          "theta": -11.5,
          "delta": 0.49,
          "gamma": 0.0015,
          "vega": 10.5,
          "iv": 0.0945
        }
      },
      "PE": {
        "instrument_token": 12203778,
        "tradingsymbol": "NIFTY25N0425800PE",
        "segment": "NFO-OPT",
        "exchange": "NFO",
        "expiry_type": "weekly",
        "last_price": 105.0,
        "ltp_change": 0.85,
        "last_trade_time": "2025-11-03T09:20:00Z",
        "oi": 11550000,
        "oi_change": 6.15,
        "volume": 280368650,
        "is_liquid": true,
        "liquidity_warnings": [],
        "greeks_with_iv": {
          "theta": -11.8,
          "delta": -0.51,
          "gamma": 0.0015,
          "vega": 10.5,
          "iv": 0.0955
        }
      }
    }
  }
];
