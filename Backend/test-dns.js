import { Resolver } from 'dns';
import { promisify } from 'util';

const resolver = new Resolver();
resolver.setServers(['8.8.8.8', '8.8.4.4']);

const resolveSrv = promisify(resolver.resolveSrv.bind(resolver));

resolveSrv('_mongodb._tcp.cluster0.8jfecds.mongodb.net')
  .then(addresses => {
    console.log('✓ DNS SRV records found:', addresses);
  })
  .catch(err => {
    console.error('✗ DNS resolution failed:', err.message);
  });
