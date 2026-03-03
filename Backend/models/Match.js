import mongoose from 'mongoose';

const matchSchema = new mongoose.Schema(
  {
    teamA: { type: String, required: true, trim: true },
    teamB: { type: String, required: true, trim: true },
    matchDate: { type: Date, required: true },
    venue: { type: String, required: true, trim: true },
    goalsTeamA: { type: Number, default: 0 },
    goalsTeamB: { type: Number, default: 0 },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  },
  { timestamps: true }
);

export default mongoose.model('Match', matchSchema);
