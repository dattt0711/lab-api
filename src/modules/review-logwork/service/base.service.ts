import { Model, FilterQuery, UpdateQuery } from 'mongoose';

export class BaseService<T> {
  constructor(protected readonly model: Model<T>) {}

  async create(data: Partial<T>): Promise<T> {
    return this.model.create(data);
  }

  async findById(id: string): Promise<T | null> {
    return this.model.findById(id).exec();
  }

  async findAll(): Promise<T[]> {
    return this.model.find().exec();
  }

  async update(id: string, data: UpdateQuery<T>): Promise<T | null> {
    return this.model.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async delete(id: string): Promise<T | null> {
    return this.model.findByIdAndDelete(id).exec();
  }

  async paginate(
    page: number = 1,
    limit: number = 10,
    conditions: FilterQuery<T> = {},
    sort: any = { createdAt: -1 }
  ): Promise<{ data: T[]; total: number; page: number; limit: number }> {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.model.find(conditions).sort(sort).skip(skip).limit(limit).exec(),
      this.model.countDocuments(conditions),
    ]);

    return { data, total, page, limit };
  }

  async findWithConditions(
    conditions: FilterQuery<T>,
    sort: any = { createdAt: -1 },
    limit?: number
  ): Promise<T[]> {
    let query = this.model.find(conditions).sort(sort);
    if (limit) query = query.limit(limit);
    return query.exec();
  }
}
